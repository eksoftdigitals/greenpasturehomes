import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitForElementToBeRemoved } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ModalProvider } from "../components/ModalContext.jsx";
import { FavoritesProvider } from "../components/FavoritesContext.jsx";
import { PaymentCalculatorWidget } from "../components/PaymentCalculatorModal.jsx";
import Estates from "../pages/Estates.jsx";
import Contact from "../pages/Contact.jsx";
import NotFound from "../pages/NotFound.jsx";

function wrap(ui, route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <FavoritesProvider>
        <ModalProvider>{ui}</ModalProvider>
      </FavoritesProvider>
    </MemoryRouter>
  );
}

describe("PaymentCalculatorWidget", () => {
  it("calculates 30% deposit and 12-month installments accurately", () => {
    wrap(<PaymentCalculatorWidget />);
    // Default estate is Fidelity Estate Phase 1, first option ₦4m (4,000,000)
    expect(screen.getByText("₦4,000,000")).toBeInTheDocument();
    // 30% of 4,000,000 = 1,200,000
    expect(screen.getByText("₦1,200,000")).toBeInTheDocument();
    // Remaining 2,800,000 / 12 = 233,333
    expect(screen.getByText("₦233,333")).toBeInTheDocument();
  });

  it("sets remaining balance to ₦0 when Outright is selected", () => {
    wrap(<PaymentCalculatorWidget />);
    fireEvent.click(screen.getByRole("button", { name: "Outright" }));
    expect(screen.getByText("₦0")).toBeInTheDocument();
  });
});

describe("Estates page", () => {
  it("filters by state, property type, search, and toggles compare view", async () => {
    wrap(<Estates />, "/estates");
    expect(screen.getByRole("heading", { level: 3, name: "Fidelity Estate Phase 1" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "FHA Gateway Estate" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ogun State" }));
    expect(screen.getByRole("heading", { level: 3, name: "FHA Gateway Estate" })).toBeInTheDocument();
    await waitForElementToBeRemoved(() =>
      screen.queryByRole("heading", { level: 3, name: "Fidelity Estate Phase 1" })
    );

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    fireEvent.change(screen.getByPlaceholderText("Search estate or location..."), {
      target: { value: "Keystone" },
    });
    expect(await screen.findByRole("heading", { level: 3, name: "Keystone Estate" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Compare/i }));
    expect(screen.getByRole("table")).toBeInTheDocument();
  });
});

describe("Contact page", () => {
  it("switches between message and inspection modes and reveals estate field", async () => {
    wrap(<Contact />, "/contact");
    expect(screen.getByRole("heading", { name: "Send Us a Message" })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Reason for Contact/i), {
      target: { value: "Property enquiry" },
    });
    expect(await screen.findByLabelText(/Estate of Interest/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Book a Site Inspection/i }));
    expect(await screen.findByRole("heading", { name: "Schedule a Site Inspection" })).toBeInTheDocument();
  });
});

describe("NotFound page", () => {
  it("renders helpful navigation links", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    wrap(<NotFound />, "/missing-page");
    expect(screen.getByText(/404 · Page Not Found/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Go home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /Explore estates/i })).toHaveAttribute("href", "/estates");
  });
});

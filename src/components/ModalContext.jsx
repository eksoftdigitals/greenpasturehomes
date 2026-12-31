import { createContext, useContext, useState } from "react";
import { trackEvent } from "../lib/analytics.js";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [inspectionEstate, setInspectionEstate] = useState(null);
  const [inspectionOpen, setInspectionOpen] = useState(false);
  const [quickViewEstate, setQuickViewEstate] = useState(null);
  const [calculatorEstate, setCalculatorEstate] = useState(null);
  const [calculatorOpen, setCalculatorOpen] = useState(false);

  const openInspection = (estateSlug = "") => {
    setQuickViewEstate(null);
    setCalculatorOpen(false);
    setInspectionEstate(estateSlug || "");
    setInspectionOpen(true);
    trackEvent("book_inspection_open", { estate: estateSlug || "general" });
  };

  const closeInspection = () => setInspectionOpen(false);

  const openQuickView = (estate) => {
    setInspectionOpen(false);
    setCalculatorOpen(false);
    setQuickViewEstate(estate);
  };

  const closeQuickView = () => setQuickViewEstate(null);

  const openCalculator = (estate = null) => {
    setInspectionOpen(false);
    setQuickViewEstate(null);
    setCalculatorEstate(estate);
    setCalculatorOpen(true);
    trackEvent("calculator_open", { estate: estate?.slug || "general" });
  };

  const closeCalculator = () => setCalculatorOpen(false);

  return (
    <ModalContext.Provider
      value={{
        inspectionOpen,
        inspectionEstate,
        openInspection,
        closeInspection,
        quickViewEstate,
        openQuickView,
        closeQuickView,
        calculatorOpen,
        calculatorEstate,
        openCalculator,
        closeCalculator,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModals must be used inside ModalProvider");
  return ctx;
}

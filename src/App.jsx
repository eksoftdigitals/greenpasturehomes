import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ModalProvider } from "./components/ModalContext.jsx";
import InspectionModal from "./components/InspectionModal.jsx";
import EstateQuickViewModal from "./components/EstateQuickViewModal.jsx";
import PaymentCalculatorModal from "./components/PaymentCalculatorModal.jsx";
import WelcomePopup from "./components/WelcomePopup.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Estates from "./pages/Estates.jsx";
import EstateDetail from "./pages/EstateDetail.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ModalProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="estates" element={<Estates />} />
            <Route path="estates/:slug" element={<EstateDetail />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="book" element={<Contact />} />
            <Route path="contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-xl px-5 py-32 text-center">
                  <h1 className="text-4xl text-g">Page not found</h1>
                  <p className="mt-3 text-mut">Use the menu to find an estate or book an inspection.</p>
                </div>
              }
            />
          </Route>
        </Routes>
        <InspectionModal />
        <EstateQuickViewModal />
        <PaymentCalculatorModal />
        <WelcomePopup />
      </ModalProvider>
    </MotionConfig>
  );
}

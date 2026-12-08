import { createContext, useContext, useState } from "react";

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

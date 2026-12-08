import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Sparkles, X } from "lucide-react";
import { useModals } from "./ModalContext.jsx";

export default function WelcomePopup() {
  const [visible, setVisible] = useState(false);
  const { openInspection, openCalculator } = useModals();

  useEffect(() => {
    if (sessionStorage.getItem("gp_welcome_dismissed")) return;
    const timer = setTimeout(() => setVisible(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem("gp_welcome_dismissed", "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", damping: 24, stiffness: 280 }}
          aria-label="Site inspection invitation"
          className="fixed bottom-5 left-5 z-30 hidden max-w-xs rounded-2xl border border-g3/30 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:block"
        >
          <button
            onClick={dismiss}
            aria-label="Dismiss notification"
            className="absolute right-3 top-3 rounded-full p-1 text-mut transition hover:bg-sage hover:text-g"
          >
            <X size={15} />
          </button>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-g2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint text-g2">
              <Sparkles size={13} />
            </span>
            Abuja & Ogun Estates
          </div>
          <p className="mt-2 font-serif text-lg font-semibold leading-snug text-g">
            Plots starting from ₦4m with flexible plans.
          </p>
          <p className="mt-1 text-xs text-mut">
            Book a free physical or live virtual inspection this week.
          </p>
          <div className="mt-3.5 flex gap-2">
            <button
              onClick={() => {
                dismiss();
                openInspection();
              }}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-g px-3 py-2 text-xs font-bold text-white transition hover:bg-g2"
            >
              <Calendar size={13} /> Book visit
            </button>
            <button
              onClick={() => {
                dismiss();
                openCalculator();
              }}
              className="rounded-lg bg-sage px-3 py-2 text-xs font-bold text-g transition hover:bg-mint"
            >
              Calculator
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

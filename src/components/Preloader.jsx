import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer;
    const finish = () => {
      timer = setTimeout(() => setReady(true), 450);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // Safety fallback so the preloader never blocks the page
    const safety = setTimeout(() => setReady(true), 2200);

    return () => {
      clearTimeout(timer);
      clearTimeout(safety);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#062216] via-g to-g2 text-white"
          role="status"
          aria-live="polite"
          aria-label="Loading Greenpasture Homes"
        >
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-g3/20 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-white/15 border-t-o"
              />
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/95 p-2.5 shadow-2xl"
              >
                <img
                  src="/greenpasture_icon.png"
                  alt="Greenpasture Homes"
                  className="h-full w-full object-contain"
                />
              </motion.div>
            </div>

            <p className="mt-5 font-serif text-lg tracking-wide text-mint">
              Greenpasture Homes
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/60">
              Building with Purpose
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

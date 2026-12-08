import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calculator, Calendar, Check, MapPin, X } from "lucide-react";
import { useModals } from "./ModalContext.jsx";

export default function EstateQuickViewModal() {
  const { quickViewEstate: e, closeQuickView, openInspection, openCalculator } = useModals();

  useEffect(() => {
    if (!e) return;
    const onKey = (ev) => ev.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [e, closeQuickView]);

  return (
    <AnimatePresence>
      {e && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeQuickView}
          className="fixed inset-0 z-50 flex items-center justify-center bg-g/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${e.name} quick view`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            onClick={(ev) => ev.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-g/10"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-[#082c1d] via-g to-g2 px-6 py-7 text-white">
              <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
              <button
                onClick={closeQuickView}
                aria-label="Close quick view"
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <X size={18} />
              </button>
              <span className="inline-block rounded-full bg-o px-3 py-1 text-xs font-bold text-white">
                {e.kind === "plot" ? "Serviced Plots" : "Ready Housing Units"}
              </span>
              <h2 className="mt-3 text-3xl">{e.name}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-mint">
                <MapPin size={15} /> {e.location}
              </p>
              <p className="mt-2 text-sm text-white/80">{e.tagline}</p>
            </div>

            <div className="p-6">
              {e.note && (
                <p className="mb-5 rounded-lg border-l-4 border-g3 bg-sage px-4 py-3 text-sm text-g">
                  {e.note}
                </p>
              )}

              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-mut">
                Available {e.kind === "plot" ? "plot sizes & prices" : "unit types & prices"}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {e.options.map((o) => (
                  <div
                    key={o.type + o.price}
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream/60 p-4"
                  >
                    <div>
                      {o.size && <p className="font-serif text-lg font-semibold text-g">{o.size}</p>}
                      <p className="text-xs text-mut">{o.type}</p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-o2 ring-1 ring-line">
                      {o.price}
                    </span>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 font-sans text-xs font-bold uppercase tracking-wider text-mut">
                Key estate features
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {e.amenities.slice(0, 6).map((a) => (
                  <li key={a} className="flex items-start gap-2 text-sm text-ink">
                    <Check size={16} className="mt-0.5 shrink-0 text-g3" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <button
                  onClick={() => openInspection(e.slug)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-o px-5 py-3 text-sm font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2"
                >
                  <Calendar size={16} /> Book inspection
                </button>
                <button
                  onClick={() => openCalculator(e)}
                  className="flex items-center justify-center gap-2 rounded-lg bg-sage px-4 py-3 text-sm font-bold text-g transition hover:bg-mint"
                >
                  <Calculator size={16} /> Payment plan
                </button>
                <Link
                  to={`/estates/${e.slug}`}
                  onClick={closeQuickView}
                  className="flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-g hover:text-o2"
                >
                  Full page <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, MapPin } from "lucide-react";
import { useModals } from "./ModalContext.jsx";

export default function EstateCard({ e }) {
  const { openQuickView } = useModals();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line transition-shadow hover:shadow-2xl hover:shadow-g/10"
    >
      <Link to={`/estates/${e.slug}`} className="relative flex h-48 items-end overflow-hidden bg-gradient-to-br from-[#082c1d] via-g to-g2 p-5">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 transition-transform duration-500 group-hover:scale-105" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-g3/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90" />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="rounded-full bg-o px-3 py-1 text-xs font-bold text-white shadow-sm">
            {e.kind === "plot" ? "Plots" : "Ready units"}
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-mint backdrop-blur-sm">
            {e.state}
          </span>
        </div>

        <div className="relative">
          <h3 className="font-serif text-xl text-white transition-transform duration-300 group-hover:translate-x-0.5">
            {e.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-white/75">{e.tagline}</p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-mut">
            <MapPin size={15} className="shrink-0 text-g2" />
            {e.location}
          </p>
          <p className="mt-3 text-lg font-bold text-o2">
            From {e.options[0].price}{" "}
            <span className="text-xs font-normal text-mut">
              per {e.kind === "plot" ? "plot" : "unit"}
            </span>
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-3.5">
          <Link
            to={`/estates/${e.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-g transition group-hover:text-o2"
          >
            View details <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => openQuickView(e)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sage px-3 py-1.5 text-xs font-bold text-g transition hover:bg-mint"
          >
            <Eye size={14} /> Quick view
          </button>
        </div>
      </div>
    </motion.div>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Heart, MapPin, ShieldCheck } from "lucide-react";
import { useModals } from "./ModalContext.jsx";
import { useFavorites } from "./FavoritesContext.jsx";
import useHero from "../hooks/useHero.js";
import { estateImageUrl } from "../lib/supabase.js";

export default function EstateCard({ e }) {
  const { openQuickView } = useModals();
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(e.slug);
  const fallbackImg = useHero(e.slug);
  const img = estateImageUrl(e.cover_path) ?? fallbackImg;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line transition-shadow hover:shadow-2xl hover:shadow-g/10"
    >
      <Link to={`/estates/${e.slug}`} className="relative flex h-48 items-end overflow-hidden bg-linear-to-br from-[#082c1d] via-g to-g2 p-5">
        {img && (
          <>
            <img
              src={img}
              alt={e.name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#062216]/90 via-g/55 to-black/20" />
          </>
        )}
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 transition-transform duration-500 group-hover:scale-105" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-g3/25 blur-2xl transition-opacity duration-300 group-hover:opacity-90" />

        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-o px-3 py-1 text-xs font-bold text-white shadow-sm">
            {e.kind === "plot" ? "Plots" : "Ready units"}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-mint backdrop-blur-sm">
              {e.state}
            </span>
            <button
              type="button"
              onClick={(ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                toggleFavorite(e.slug);
              }}
              aria-label={saved ? `Remove ${e.name} from shortlist` : `Save ${e.name} to shortlist`}
              className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-sm transition ${
                saved ? "bg-white text-o shadow-sm" : "bg-white/20 text-white hover:bg-white/35"
              }`}
            >
              <Heart size={14} className={saved ? "fill-o text-o" : ""} />
            </button>
          </div>
        </div>

        <div className="relative">
          <h3 className="font-serif text-xl text-white transition-transform duration-300 group-hover:translate-x-0.5">
            {e.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-white/80">{e.tagline}</p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="flex items-center gap-1.5 text-sm text-mut">
            <MapPin size={15} className="shrink-0 text-g2" />
            {e.location}
          </p>
          {e.title && (
            <p className="mt-2 inline-flex items-center gap-1 rounded-md bg-sage px-2.5 py-1 text-[11px] font-semibold text-g">
              <ShieldCheck size={13} className="text-g2" />
              {e.title}
            </p>
          )}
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
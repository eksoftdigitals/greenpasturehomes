import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, MapPin, MessageCircle, Trash2, X } from "lucide-react";
import { useFavorites } from "./FavoritesContext.jsx";
import useEstates from "../hooks/useEstates.js";
import { openWhatsApp } from "../lib/whatsapp.js";

export default function FavoritesModal() {
  const { favorites, toggleFavorite, clearFavorites, shortlistOpen, closeShortlist } = useFavorites();
  const ESTATES = useEstates();
  const savedEstates = ESTATES.filter((e) => favorites.includes(e.slug));

  useEffect(() => {
    if (!shortlistOpen) return;
    const onKey = (e) => e.key === "Escape" && closeShortlist();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortlistOpen, closeShortlist]);

  const sendShortlist = () => {
    const lines = savedEstates.map(
      (e, i) => `${i + 1}. ${e.name} (${e.location}) — From ${e.options[0]?.price}`
    );
    const msg = `Hello Greenpasture Homes, I'd like more details on my shortlisted estates:\n${lines.join("\n")}`;
    openWhatsApp(msg);
  };

  return (
    <AnimatePresence>
      {shortlistOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeShortlist}
          className="fixed inset-0 z-50 flex items-center justify-center bg-g/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Saved estates shortlist"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-g/10"
          >
            <button
              onClick={closeShortlist}
              aria-label="Close shortlist"
              className="absolute right-4 top-4 rounded-full bg-sage p-2 text-g transition hover:bg-mint"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-g2">
                <Heart size={20} className="fill-current" />
              </div>
              <div>
                <h2 className="text-2xl text-g">Saved Estates</h2>
                <p className="text-xs text-mut">
                  {savedEstates.length === 0
                    ? "Save estates to compare and enquire together."
                    : `${savedEstates.length} estate${savedEstates.length === 1 ? "" : "s"} shortlisted`}
                </p>
              </div>
            </div>

            {savedEstates.length === 0 ? (
              <div className="mt-6 rounded-xl bg-cream p-6 text-center ring-1 ring-line">
                <p className="text-sm text-mut">
                  Tap the heart icon on any estate card to add it to your shortlist.
                </p>
                <Link
                  to="/estates"
                  onClick={closeShortlist}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-g px-4 py-2 text-xs font-bold text-white transition hover:bg-g2"
                >
                  Browse estates <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <>
                <ul className="mt-5 space-y-3">
                  {savedEstates.map((e) => (
                    <li
                      key={e.slug}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream/60 p-4"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/estates/${e.slug}`}
                          onClick={closeShortlist}
                          className="font-serif text-lg font-semibold text-g hover:text-o2"
                        >
                          {e.name}
                        </Link>
                        <p className="flex items-center gap-1 text-xs text-mut">
                          <MapPin size={12} className="shrink-0 text-g2" />
                          {e.location}
                        </p>
                        <p className="mt-1 text-sm font-bold text-o2">
                          From {e.options[0]?.price}{" "}
                          <span className="text-xs font-normal text-mut">/{e.kind}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(e.slug)}
                        aria-label={`Remove ${e.name} from shortlist`}
                        className="rounded-lg p-2 text-mut transition hover:bg-white hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={clearFavorites}
                    className="text-xs font-semibold text-mut hover:text-red-600"
                  >
                    Clear all
                  </button>
                  <button
                    type="button"
                    onClick={sendShortlist}
                    className="inline-flex items-center gap-2 rounded-lg bg-o px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2"
                  >
                    <MessageCircle size={16} /> Enquire on WhatsApp
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

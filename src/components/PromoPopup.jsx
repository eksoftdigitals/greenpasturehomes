import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, X } from "lucide-react";
import { supabase, imageUrl } from "../lib/supabase.js";
import { useModals } from "./ModalContext.jsx";

export default function PromoPopup() {
  const [promo, setPromo] = useState(null);
  const [visible, setVisible] = useState(false);
  const { openInspection, openCalculator } = useModals();
  const navigate = useNavigate();

  useEffect(() => {
    if (!supabase) return;
    let timer;
    supabase
      .from("promos")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return;
        if (data.ends_at && new Date(data.ends_at) < new Date(new Date().toDateString())) return;
        if (sessionStorage.getItem(`gp_promo_dismissed_${data.id}`)) return;
        setPromo(data);
        timer = setTimeout(() => setVisible(true), 2200);
      });

    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
    if (promo) {
      sessionStorage.setItem(`gp_promo_dismissed_${promo.id}`, "1");
    }
  };

  const handleAction = () => {
    if (!promo) return;
    dismiss();
    const link = promo.cta_link || "/estates";
    if (link === "#inspection") {
      openInspection();
    } else if (link === "#calculator") {
      openCalculator();
    } else if (link.startsWith("http")) {
      window.open(link, "_blank", "noopener");
    } else {
      navigate(link);
    }
  };

  return (
    <AnimatePresence>
      {visible && promo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={dismiss}
          className="fixed inset-0 z-50 flex items-center justify-center bg-g/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={promo.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-g/15"
          >
            {promo.image_path ? (
              <div className="relative h-52 w-full bg-g">
                <img
                  src={imageUrl(promo.image_path)}
                  alt={promo.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062216]/90 via-black/30 to-black/20" />
                <button
                  onClick={dismiss}
                  aria-label="Close promo"
                  className="absolute right-4 top-4 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition hover:bg-black/60"
                >
                  <X size={16} />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-o px-3 py-1 text-xs font-bold text-white shadow-sm">
                    <Sparkles size={12} /> {promo.badge || "Special Offer"}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl leading-snug">
                    {promo.title}
                  </h2>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden bg-gradient-to-br from-[#062216] via-g to-g2 p-6 text-white">
                <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
                <button
                  onClick={dismiss}
                  aria-label="Close promo"
                  className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition hover:bg-white/25"
                >
                  <X size={16} />
                </button>
                <span className="relative inline-flex items-center gap-1.5 rounded-full bg-o px-3 py-1 text-xs font-bold text-white shadow-sm">
                  <Sparkles size={12} /> {promo.badge || "Special Offer"}
                </span>
                <h2 className="relative mt-3 font-serif text-2xl leading-snug md:text-3xl">
                  {promo.title}
                </h2>
              </div>
            )}

            <div className="p-6">
              <p className="text-sm leading-relaxed text-mut">{promo.description}</p>
              {promo.ends_at && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-sage px-3 py-1.5 text-xs font-semibold text-g">
                  <Calendar size={13} className="text-g2" />
                  Offer valid until {new Date(promo.ends_at).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })}
                </p>
              )}
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAction}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-o px-5 py-3 text-sm font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2"
                >
                  {promo.cta_label || "Explore Offer"} <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="rounded-xl px-4 py-3 text-xs font-semibold text-mut hover:bg-sage hover:text-g"
                >
                  Later
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

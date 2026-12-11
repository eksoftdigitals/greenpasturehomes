import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, Sparkles, Video, MapPin, X } from "lucide-react";
import useEstates from "../hooks/useEstates.js";
import { EMAIL, PHONE_RAW } from "../data/site.js";
import { saveEnquiry } from "../lib/supabase.js";
import { useModals } from "./ModalContext.jsx";

const TIMES = ["9:00am", "10:00am", "11:00am", "12:00pm", "1:00pm", "2:00pm", "3:00pm", "4:00pm"];
const field =
  "mt-1 w-full rounded-lg border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25";

export default function InspectionModal() {
  const ESTATES = useEstates();
  const { inspectionOpen, inspectionEstate, closeInspection } = useModals();
  const [visitMode, setVisitMode] = useState("In-person site visit");
  const [sent, setSent] = useState(false);
  const [estateVal, setEstateVal] = useState("");
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setSent(false);
  }, [inspectionEstate, inspectionOpen]);

  useEffect(() => {
    const matched = ESTATES.find((e) => e.slug === inspectionEstate);
    setEstateVal(matched ? `${matched.name}, ${matched.location}` : "");
  }, [inspectionEstate, inspectionOpen, ESTATES]);

  useEffect(() => {
    if (!inspectionOpen) return;
    const onKey = (e) => e.key === "Escape" && closeInspection();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectionOpen, closeInspection]);

  const submit = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    const msg = `Site inspection request (${visitMode})\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEstate: ${d.estate}\nDate: ${d.date} at ${d.time}\nNotes: ${d.notes || "None"}`;
    saveEnquiry({
      kind: "inspection_modal",
      visit_mode: visitMode,
      name: d.name,
      phone: d.phone,
      email: d.email,
      estate: d.estate,
      preferred_date: d.date,
      preferred_time: d.time,
      message: d.notes || "",
    });
    window.open(`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <AnimatePresence>
      {inspectionOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeInspection}
          className="fixed inset-0 z-50 flex items-center justify-center bg-g/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Book a site inspection"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-g/10"
          >
            <div className="relative overflow-hidden bg-linear-to-br from-g to-g2 px-6 py-6 text-white">
              <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
              <button
                onClick={closeInspection}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <X size={18} />
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-g3/25 px-3 py-1 text-xs font-semibold text-mint ring-1 ring-g3/40">
                <Sparkles size={13} /> Free guided tour
              </span>
              <h2 className="mt-2.5 text-2xl md:text-3xl">Book a site inspection</h2>
              <p className="mt-1 text-sm text-white/80">
                Inspect in person or join a live video tour from anywhere in the world.
              </p>
            </div>

            {sent ? (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint text-g2"
                >
                  <CheckCircle2 size={36} />
                </motion.div>
                <h3 className="mt-4 text-2xl text-g">Inspection request ready!</h3>
                <p className="mt-2 text-sm text-mut">
                  Your booking details opened in WhatsApp. Hit send there so our team can confirm your slot right away, or email{" "}
                  <a href={`mailto:${EMAIL}`} className="font-semibold text-g underline">
                    {EMAIL}
                  </a>
                  .
                </p>
                <button
                  onClick={closeInspection}
                  className="mt-6 rounded-lg bg-g px-6 py-2.5 text-sm font-bold text-white transition hover:bg-g2"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-4 p-6 sm:grid-cols-2">
                <div className="flex gap-2 sm:col-span-2">
                  {[
                    ["In-person site visit", MapPin],
                    ["Live virtual tour", Video],
                  ].map(([mode, Icon]) => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setVisitMode(mode)}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                        visitMode === mode
                          ? "border-g2 bg-sage text-g ring-1 ring-g2"
                          : "border-line bg-white text-mut hover:border-g2/50"
                      }`}
                    >
                      <Icon size={16} />
                      {mode}
                    </button>
                  ))}
                </div>

                <label className="text-xs font-semibold text-ink">
                  Full name *
                  <input name="name" required placeholder="e.g. Chinedu Okafor" className={field} />
                </label>
                <label className="text-xs font-semibold text-ink">
                  Phone / WhatsApp *
                  <input name="phone" type="tel" required placeholder="+234..." className={field} />
                </label>
                <label className="text-xs font-semibold text-ink sm:col-span-2">
                  Email address *
                  <input name="email" type="email" required placeholder="you@example.com" className={field} />
                </label>
                <label className="text-xs font-semibold text-ink sm:col-span-2">
                  Estate of interest *
                  <select
                    name="estate"
                    required
                    value={estateVal}
                    onChange={(e) => setEstateVal(e.target.value)}
                    className={field}
                  >
                    <option value="" disabled>
                      Pick an estate
                    </option>
                    {ESTATES.map((e) => (
                      <option key={e.slug} value={`${e.name}, ${e.location}`}>
                        {e.name} — {e.location}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold text-ink">
                  Preferred date *
                  <input name="date" type="date" min={today} required className={field} />
                </label>
                <label className="text-xs font-semibold text-ink">
                  Preferred time *
                  <select name="time" required defaultValue="" className={field}>
                    <option value="" disabled>
                      Select time
                    </option>
                    {TIMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-semibold text-ink sm:col-span-2">
                  Questions or notes
                  <textarea name="notes" rows="2" placeholder="Plot size, payment plan, or pickup details..." className={field} />
                </label>
                <button className="flex items-center justify-center gap-2 rounded-lg bg-o px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-o/25 transition hover:bg-o2 sm:col-span-2">
                  <Calendar size={17} />
                  Confirm via WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calculator, MessageCircle, X } from "lucide-react";
import useEstates from "../hooks/useEstates.js";
import { openWhatsApp } from "../lib/whatsapp.js";
import { trackEvent } from "../lib/analytics.js";
import { useModals } from "./ModalContext.jsx";

const parsePrice = (str) => {
  const num = parseFloat(str.replace(/[^\d.]/g, ""));
  if (str.toLowerCase().includes("m")) return num * 1_000_000;
  return num;
};

const formatNaira = (amount) =>
  "₦" + Math.round(amount).toLocaleString("en-NG");

export function PaymentCalculatorWidget({ initialEstate = null }) {
  const ESTATES = useEstates();
  const [slug, setSlug] = useState(initialEstate?.slug || ESTATES[0]?.slug);
  const [optIdx, setOptIdx] = useState(0);
  const [depositPct, setDepositPct] = useState(30);
  const [months, setMonths] = useState(12);

  useEffect(() => {
    if (initialEstate?.slug) {
      setSlug(initialEstate.slug);
      setOptIdx(0);
    }
  }, [initialEstate]);

  const estate = ESTATES.find((e) => e.slug === slug) || ESTATES[0];
  if (!estate) return null;

  const option = estate.options[optIdx] || estate.options[0];
  const total = parsePrice(option.price);
  const deposit = months === 0 ? total : (total * depositPct) / 100;
  const balance = Math.max(0, total - deposit);
  const monthly = months > 0 ? balance / months : 0;

  const sendPlan = () => {
    const planLabel = months === 0 ? "Outright payment" : `${depositPct}% deposit + ${months} monthly installments`;
    const msg = `Payment plan inquiry\nEstate: ${estate.name} (${estate.location})\nOption: ${option.size ? option.size + " — " : ""}${option.type} (${option.price})\nPlan: ${planLabel}\nInitial deposit: ${formatNaira(deposit)}\nMonthly payment: ${months > 0 ? formatNaira(monthly) : "N/A (Outright)"}`;
    trackEvent("payment_plan_whatsapp", {
      estate: estate.slug,
      option: option.size || option.type,
      months,
      deposit_pct: depositPct,
    });
    openWhatsApp(msg, { source: "payment_calculator", estate: estate.slug });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-mut">
            1. Select Estate
          </label>
          <select
            value={estate.slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setOptIdx(0);
            }}
            className="mt-1.5 w-full rounded-lg border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25"
          >
            {ESTATES.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name} ({e.state})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-mut">
            2. Choose Plot / Unit
          </label>
          <select
            value={optIdx}
            onChange={(e) => setOptIdx(Number(e.target.value))}
            className="mt-1.5 w-full rounded-lg border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25"
          >
            {estate.options.map((o, idx) => (
              <option key={`${o.size ?? ""}-${o.type}-${o.price}`} value={idx}>
                {o.size ? `${o.size} — ` : ""}
                {o.type} ({o.price})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-mut">
            3. Payment Duration
          </label>
          <div className="mt-1.5 grid grid-cols-5 gap-1.5">
            {[0, 3, 6, 12, 18].map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMonths(m)}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  months === m
                    ? "bg-g text-white shadow-sm"
                    : "bg-sage text-g hover:bg-mint"
                }`}
              >
                {m === 0 ? "Outright" : `${m}m`}
              </button>
            ))}
          </div>
        </div>

        {months > 0 && (
          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-mut">
                4. Initial Deposit
              </label>
              <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-g">
                {depositPct}%
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={70}
              step={10}
              value={depositPct}
              onChange={(e) => setDepositPct(Number(e.target.value))}
              className="mt-2 w-full accent-g2"
            />
            <div className="flex justify-between text-[11px] text-mut">
              <span>20%</span>
              <span>40%</span>
              <span>70%</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between rounded-xl bg-linear-to-br from-g to-g2 p-6 text-white shadow-inner">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-mint">
            Estimated Breakdown
          </p>
          <p className="mt-1 text-sm text-white/75">
            {estate.name} · {option.size || option.type}
          </p>

          <div className="mt-5 space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-white/75">Total property price</span>
              <span className="font-serif text-xl font-semibold">{formatNaira(total)}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-white/75">Initial deposit</span>
              <span className="font-serif text-2xl font-bold text-o">
                {formatNaira(deposit)}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
              <span className="text-sm text-white/75">
                {months === 0 ? "Remaining balance" : `Monthly (${months} mos)`}
              </span>
              <span className="font-serif text-2xl font-bold text-mint">
                {months === 0 ? "₦0" : formatNaira(monthly)}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={sendPlan}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-o px-5 py-3 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-o2"
        >
          <MessageCircle size={17} /> Lock in this plan on WhatsApp
        </button>
      </div>
    </div>
  );
}

export default function PaymentCalculatorModal() {
  const { calculatorOpen, calculatorEstate, closeCalculator } = useModals();

  useEffect(() => {
    if (!calculatorOpen) return;
    const onKey = (e) => e.key === "Escape" && closeCalculator();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [calculatorOpen, closeCalculator]);

  return (
    <AnimatePresence>
      {calculatorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeCalculator}
          className="fixed inset-0 z-50 flex items-center justify-center bg-g/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Flexible payment plan calculator"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-g/10 md:p-8"
          >
            <button
              onClick={closeCalculator}
              aria-label="Close calculator"
              className="absolute right-4 top-4 rounded-full bg-sage p-2 text-g transition hover:bg-mint"
            >
              <X size={18} />
            </button>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-g2">
                <Calculator size={22} />
              </div>
              <div>
                <h2 className="text-2xl text-g">Flexible Payment Calculator</h2>
                <p className="text-sm text-mut">
                  Estimate your initial deposit and monthly installments in seconds.
                </p>
              </div>
            </div>
            <PaymentCalculatorWidget initialEstate={calculatorEstate} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
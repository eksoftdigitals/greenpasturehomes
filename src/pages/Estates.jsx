import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import EstateCard from "../components/EstateCard.jsx";
import { ESTATES } from "../data/estates.js";

export default function Estates() {
  const [stateFilter, setStateFilter] = useState("All");
  const [kindFilter, setKindFilter] = useState("All");
  const [query, setQuery] = useState("");

  const list = ESTATES.filter((e) => {
    const matchState = stateFilter === "All" || e.state === stateFilter;
    const matchKind = kindFilter === "All" || e.kind === kindFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.tagline.toLowerCase().includes(q);
    return matchState && matchKind && matchQuery;
  });

  const reset = () => {
    setStateFilter("All");
    setKindFilter("All");
    setQuery("");
  };

  return (
    <>
      <PageHead badge="8 Active Estates" title="Our estates">
        Choose an estate, preview plots or ready units, calculate payments, or book a visit.
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-9 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-line lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {["All", "Abuja", "Ogun"].map((s) => (
              <button
                key={s}
                onClick={() => setStateFilter(s)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  stateFilter === s
                    ? "bg-g text-white shadow-sm"
                    : "bg-sage text-g hover:bg-mint"
                }`}
              >
                {s === "Ogun" ? "Ogun State" : s}
              </button>
            ))}

            <span className="mx-1 hidden h-6 w-px bg-line sm:inline-block" />

            {[
              ["All", "All types"],
              ["plot", "Plots"],
              ["unit", "Ready units"],
            ].map(([val, label]) => (
              <button
                key={val}
                onClick={() => setKindFilter(val)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  kindFilter === val
                    ? "bg-o text-white shadow-sm"
                    : "border border-line bg-white text-mut hover:border-g2 hover:text-g"
                }`}
              >
                {val === "All" && <SlidersHorizontal size={13} />}
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mut" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search estate or location..."
              className="w-full rounded-xl border border-line bg-cream/60 py-2.5 pl-10 pr-9 text-sm text-ink outline-none transition focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-mut hover:bg-sage hover:text-g"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {list.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center ring-1 ring-line">
            <p className="font-serif text-2xl text-g">No estates match your filters</p>
            <p className="mt-2 text-sm text-mut">Try clearing your search or switching location filters.</p>
            <button
              onClick={reset}
              className="mt-5 rounded-lg bg-g px-5 py-2.5 text-sm font-bold text-white transition hover:bg-g2"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((e) => (
                <motion.div
                  key={e.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <EstateCard e={e} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </>
  );
}

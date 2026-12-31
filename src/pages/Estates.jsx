import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, ArrowRight, Calendar, LayoutGrid, PlayCircle, Search, SlidersHorizontal, X } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import EstateCard from "../components/EstateCard.jsx";
import { FadeUp } from "../components/Motion.jsx";
import { useModals } from "../components/ModalContext.jsx";
import useEstates from "../hooks/useEstates.js";

export default function Estates() {
  const ESTATES = useEstates();
  const { openInspection } = useModals();
  const [stateFilter, setStateFilter] = useState("All");
  const [kindFilter, setKindFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");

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
      <SeoHead
        title="Estates"
        description="Explore verified plots and ready housing units in Karshi, Ketti-Kabusa, Apo Tafyi, Wasa (Abuja) and Ofada-Owode (Ogun State)."
      />
      <PageHead badge={`${ESTATES.length} Active Estates`} hero="estates" title="Our estates">
        Choose an estate, preview plots or ready units, compare options, or book a visit.
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="mb-9 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-line lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...new Set(ESTATES.map((e) => e.state))].map((s) => (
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

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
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

            <div className="flex rounded-xl bg-sage p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  view === "grid" ? "bg-g text-white shadow-sm" : "text-g hover:bg-mint"
                }`}
              >
                <LayoutGrid size={14} /> Cards
              </button>
              <button
                type="button"
                onClick={() => setView("compare")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  view === "compare" ? "bg-g text-white shadow-sm" : "text-g hover:bg-mint"
                }`}
              >
                <ArrowLeftRight size={14} /> Compare
              </button>
            </div>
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
        ) : view === "compare" ? (
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-line">
            <table className="w-full min-w-170 text-left text-sm">
              <thead className="border-b border-line bg-sage/70 text-xs font-bold uppercase tracking-wider text-g">
                <tr>
                  <th className="px-5 py-4">Estate</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Starting Price</th>
                  <th className="px-5 py-4">Title / Status</th>
                  <th className="px-5 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {list.map((e) => (
                  <tr key={e.slug} className="transition hover:bg-cream/60">
                    <td className="px-5 py-4 font-serif text-base font-semibold text-g">{e.name}</td>
                    <td className="px-5 py-4 text-mut">{e.location}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-sage px-2.5 py-1 text-xs font-semibold text-g">
                        {e.kind === "plot" ? "Serviced plots" : "Ready units"}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-o2">
                      {e.options[0].price}{" "}
                      <span className="text-xs font-normal text-mut">/{e.kind}</span>
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-g2">{e.title || "CofO & RofO"}</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/estates/${e.slug}`}
                        className="rounded-lg bg-g px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-g2"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

        {/* Ogun State Video Spotlight */}
        <FadeUp className="mt-16 overflow-hidden rounded-2xl bg-linear-to-br from-[#072719] via-g to-g2 p-6 text-white shadow-xl md:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="aspect-video overflow-hidden rounded-xl bg-black/30 ring-1 ring-white/15 lg:col-span-7">
              <iframe
                src="https://player.vimeo.com/video/1206765897?title=0&byline=0&portrait=0"
                title="FHA Gateway Estate, Ofada-Owode, Ogun State"
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-g3/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-mint ring-1 ring-g3/40">
                <PlayCircle size={13} /> Ogun State Spotlight
              </span>
              <h2 className="mt-3 text-2xl md:text-3xl">FHA Gateway Estate</h2>
              <p className="mt-2 text-sm text-mint">Ofada-Owode, Ogun State · Easy FHA mortgage financing</p>
              <p className="mt-3 text-sm text-white/80">
                A 195-unit residential project by the Federal Housing Authority, Greenpasture Homes, and Akkenog International Company Limited along the Ofada-Mowe corridor.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/estates/gateway"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-g transition hover:bg-mint"
                >
                  Explore estate <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => openInspection("gateway")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-o px-5 py-2.5 text-sm font-bold text-white transition hover:bg-o2"
                >
                  <Calendar size={15} /> Book inspection
                </button>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
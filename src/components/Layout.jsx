import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Calculator, Calendar, Heart, Menu, MessageCircle, X } from "lucide-react";
import { PHONE, PHONE_RAW, EMAIL, HEAD_OFFICE, BRANCH_OFFICE, SOCIALS } from "../data/site.js";
import { useModals } from "./ModalContext.jsx";
import { useFavorites } from "./FavoritesContext.jsx";
import { trackEvent } from "../lib/analytics.js";
import AlertSignup from "./AlertSignup.jsx";
import InstallAppButton from "./InstallAppButton.jsx";

const NAV = [
  ["/", "Home"],
  ["/about", "About"],
  ["/estates", "Estates"],
  ["/services", "Services"],
  // ["/gallery", "Gallery"],
  ["/news", "Blog"],
  ["/contact", "Contact"],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();
  const { openInspection, openCalculator } = useModals();
  const { favorites, openShortlist } = useFavorites();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-linear-to-r from-g3 via-g2 to-o"
      />

      <header className="sticky top-0 z-30 border-b border-line/80 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5">
          <Link to="/" className="flex items-center gap-2 transition hover:opacity-90">
            <img src="/logo.png" alt="Greenpasture Homes" className="h-12 w-auto" />
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-semibold transition ${
                    isActive ? "text-g2" : "text-g/80 hover:text-g"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-o"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            {favorites.length > 0 && (
              <button
                onClick={openShortlist}
                className="relative flex items-center gap-1.5 rounded-lg bg-mint px-3 py-2.5 text-xs font-bold text-g transition hover:bg-g3/20"
                title="View saved estates"
                aria-label={`Saved estates (${favorites.length})`}
              >
                <Heart size={15} className="fill-o text-o" />
                <span>{favorites.length}</span>
              </button>
            )}
            <button
              onClick={() => openCalculator()}
              className="flex items-center gap-1.5 rounded-lg bg-sage px-3.5 py-2.5 text-xs font-bold text-g transition hover:bg-mint"
              title="Open payment plan calculator"
            >
              <Calculator size={15} /> Calculator
            </button>
            <button
              onClick={() => openInspection()}
              className="flex items-center gap-1.5 rounded-lg bg-g px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-g/20 transition hover:bg-g2"
            >
              <Calendar size={15} /> Book inspection
            </button>
          </div>

          <button
            className="rounded-lg p-2 text-g transition hover:bg-sage md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-cream px-5 md:hidden"
            >
              <div className="flex flex-col gap-3.5 py-5">
                {NAV.map(([to, label]) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    className={({ isActive }) =>
                      `text-sm font-semibold ${isActive ? "text-o2" : "text-g"}`
                    }
                  >
                    {label}
                  </NavLink>
                ))}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {favorites.length > 0 && (
                    <button
                      onClick={() => {
                        setOpen(false);
                        openShortlist();
                      }}
                      className="col-span-2 flex items-center justify-center gap-1.5 rounded-lg bg-mint px-4 py-2.5 text-xs font-bold text-g"
                    >
                      <Heart size={14} className="fill-o text-o" /> Saved estates ({favorites.length})
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setOpen(false);
                      openCalculator();
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-sage px-4 py-3 text-xs font-bold text-g"
                  >
                    <Calculator size={15} /> Calculator
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      openInspection();
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-o px-4 py-3 text-xs font-bold text-white"
                  >
                    <Calendar size={15} /> Book visit
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="relative overflow-hidden bg-[#072418] px-5 py-16 text-sm text-white/75">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src="/logo.png" alt="Greenpasture Homes" className="h-14 w-auto rounded-lg bg-white p-1.5 shadow" />
            <p className="mt-4 max-w-sm leading-relaxed">
              Affordable land, housing estates and property investment in Abuja and Ogun State, with flexible payment plans and verifiable titles.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => openInspection()}
                className="rounded-lg bg-o px-4 py-2 text-xs font-bold text-white transition hover:bg-o2"
              >
                Book a site visit
              </button>
              <button
                onClick={() => openCalculator()}
                className="rounded-lg border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Payment calculator
              </button>
              <InstallAppButton />
            </div>
            <AlertSignup variant="footer" source="footer" />
          </div>

          <div>
            <h3 className="mb-3 font-sans text-base font-bold text-o">Offices</h3>
            <p>
              <b className="text-white">Head office:</b> {HEAD_OFFICE}
            </p>
            <p className="mt-3">
              <b className="text-white">Branch office:</b> {BRANCH_OFFICE}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-sans text-base font-bold text-o">Contact</h3>
            <p>
              <a href={`tel:+${PHONE_RAW}`} className="transition hover:text-mint">
                {PHONE}
              </a>
            </p>
            <p className="mt-1">
              <a href={`mailto:${EMAIL}`} className="transition hover:text-mint">
                {EMAIL}
              </a>
            </p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
              {SOCIALS.map(([n, u]) => (
                <a key={n} href={u} target="_blank" rel="noreferrer" className="transition hover:text-o">
                  {n}
                </a>
              ))}
            </p>
          </div>
        </div>
        <div className="relative mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs">
          <span>© {new Date().getFullYear()} Greenpasture Homes. RC: 1138175.</span>
          <span className="flex flex-wrap gap-5">
            <Link to="/gallery" className="hover:text-o">Gallery</Link>
            <Link to="/testimonials" className="hover:text-o">Testimonials</Link>
            <Link to="/news" className="hover:text-o">News</Link>
            <Link to="/privacy-policy" className="hover:text-o">Privacy policy</Link>
          </span>
          <span className="font-semibold text-mint/85">Building with Purpose. Delivering with Integrity.</span>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-g shadow-lg ring-1 ring-line transition hover:bg-sage"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={`https://wa.me/${PHONE_RAW}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative flex items-center gap-2 rounded-full bg-linear-to-r from-[#17a35b] to-g3 px-5 py-3 font-bold text-white shadow-xl shadow-g3/30"
        >
          <span className="absolute -inset-0.5 -z-10 animate-ping rounded-full bg-g3/35" style={{ animationDuration: "2.8s" }} />
          <MessageCircle size={20} />
          <span>Chat</span>
        </motion.a>
      </div>
    </>
  );
}

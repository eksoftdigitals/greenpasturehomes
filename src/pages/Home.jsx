import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calculator, Calendar, ChevronDown, Compass, MapPin, Quote, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import EstateCard from "../components/EstateCard.jsx";
import { AnimatedCounter, FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { PaymentCalculatorWidget } from "../components/PaymentCalculatorModal.jsx";
import { useModals } from "../components/ModalContext.jsx";
import { ESTATES } from "../data/estates.js";
import { FAQS, PROCESS_STEPS, TESTIMONIALS } from "../data/site.js";

const WHY = [
  { icon: ShieldCheck, title: "Verified titles", desc: "Estates come with CofO and RofO, with approvals you can verify independently." },
  { icon: Wallet, title: "Flexible payment plans", desc: "Tailored installment plans that suit individuals, families and diaspora investors." },
  { icon: Compass, title: "Guidance at every step", desc: "From inquiry and site inspection to documentation and physical allocation." },
];

export default function Home() {
  const { openInspection, openQuickView } = useModals();
  const [openFaq, setOpenFaq] = useState(0);
  const featured = ESTATES[3]; // Keystone Estate

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#062216] via-g to-g2 px-5 py-20 text-white md:py-28">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.34, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-g3 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.14, 0.24, 0.14] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-o blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-mint ring-1 ring-white/20 backdrop-blur-sm"
            >
              <Sparkles size={14} className="text-o" />
              CAC & REDAN Registered Developer · Since 2013
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-5 text-5xl leading-[1.08] md:text-6xl lg:text-7xl"
            >
              Find your place.{" "}
              <span className="bg-gradient-to-r from-mint to-g3 bg-clip-text text-transparent">
                Build your future.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-xl text-lg text-white/80"
            >
              Affordable land, residential estates and investment property in Abuja and Ogun State, with flexible payment plans and verifiable titles.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-wrap gap-3.5"
            >
              <Link
                to="/estates"
                className="inline-flex items-center gap-2 rounded-xl bg-o px-7 py-3.5 font-bold text-white shadow-lg shadow-o/25 transition hover:bg-o2"
              >
                Explore estates <ArrowRight size={17} />
              </Link>
              <button
                onClick={() => openInspection()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-g"
              >
                <Calendar size={17} /> Book an inspection
              </button>
            </motion.div>
          </div>

          {/* Featured Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-o px-3 py-1 text-xs font-bold text-white">Featured Estate</span>
                <span className="text-xs font-semibold text-mint">Buy & Build</span>
              </div>
              <h2 className="mt-4 text-3xl text-white">{featured.name}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-mint">
                <MapPin size={15} /> {featured.location}
              </p>
              <p className="mt-3 text-sm text-white/80">{featured.note}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-black/20 p-4">
                <div>
                  <p className="text-xs text-white/65">Starting from</p>
                  <p className="font-serif text-2xl font-bold text-o">{featured.options[0].price}</p>
                </div>
                <div>
                  <p className="text-xs text-white/65">Plot sizes</p>
                  <p className="font-serif text-xl font-semibold text-white">250 – 500 sqm</p>
                </div>
              </div>
              <div className="mt-5 flex gap-2.5">
                <button
                  onClick={() => openQuickView(featured)}
                  className="flex-1 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-g transition hover:bg-mint"
                >
                  Quick preview
                </button>
                <button
                  onClick={() => openInspection(featured.slug)}
                  className="flex-1 rounded-lg bg-g3 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-g2"
                >
                  Book visit
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-9 text-center md:grid-cols-4">
          <FadeUp delay={0}>
            <p className="font-serif text-3xl font-semibold text-g">
              Since <AnimatedCounter to={2013} />
            </p>
            <p className="mt-1 text-sm text-mut">Building homes in Abuja</p>
          </FadeUp>
          <FadeUp delay={0.07}>
            <p className="font-serif text-3xl font-semibold text-g">
              <AnimatedCounter to={8} />
            </p>
            <p className="mt-1 text-sm text-mut">Estates across two states</p>
          </FadeUp>
          <FadeUp delay={0.14}>
            <p className="font-serif text-3xl font-semibold text-g">
              <AnimatedCounter to={32.1} decimals={1} suffix=" ha" />
            </p>
            <p className="mt-1 text-sm text-mut">Developed in Apo Resettlement</p>
          </FadeUp>
          <FadeUp delay={0.21}>
            <p className="font-serif text-2xl font-semibold text-g md:text-3xl">CAC & REDAN</p>
            <p className="mt-1 text-sm text-mut">Registered developer</p>
          </FadeUp>
        </div>
      </section>

      {/* Estates */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <FadeUp className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-g2">Verified Properties</span>
            <h2 className="mt-1 text-3xl text-g md:text-4xl">Our estates</h2>
          </div>
          <Link to="/estates" className="inline-flex items-center gap-1.5 font-semibold text-o2 transition hover:gap-2.5">
            See all estates <ArrowRight size={16} />
          </Link>
        </FadeUp>
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ESTATES.slice(0, 6).map((e) => (
            <StaggerItem key={e.slug}>
              <EstateCard e={e} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Interactive Payment Calculator */}
      <section className="bg-dot-sage border-y border-line bg-sage/60 px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <FadeUp className="mb-8 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-g">
              <Calculator size={13} /> Smart Planner
            </span>
            <h2 className="mt-3 text-3xl text-g md:text-4xl">Plan your payments effortlessly</h2>
            <p className="mx-auto mt-2 max-w-xl text-mut">
              Pick an estate, choose your initial deposit and spread the balance over 3 to 18 months.
            </p>
          </FadeUp>
          <FadeUp delay={0.1} className="rounded-2xl bg-white p-6 shadow-xl shadow-g/5 ring-1 ring-line md:p-8">
            <PaymentCalculatorWidget />
          </FadeUp>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <FadeUp>
          <span className="text-xs font-bold uppercase tracking-wider text-g2">Simple & Transparent</span>
          <h2 className="mt-1 text-3xl text-g md:text-4xl">How owning with us works</h2>
        </FadeUp>
        <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((p) => (
            <StaggerItem key={p.step}>
              <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint font-serif text-lg font-bold text-g">
                  {p.step}
                </span>
                <h3 className="mt-4 text-xl text-g">{p.title}</h3>
                <p className="mt-2 text-sm text-mut">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Why Greenpasture */}
      <section className="bg-mist px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <FadeUp>
            <h2 className="text-3xl text-g md:text-4xl">Why buy with Greenpasture</h2>
          </FadeUp>
          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {WHY.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-2xl border-l-4 border-o bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage text-g2">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-4 text-xl text-g">{title}</h3>
                  <p className="mt-2 text-mut">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <FadeUp className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl text-g md:text-4xl">What clients say</h2>
          <Link to="/testimonials" className="text-sm font-semibold text-o2 hover:underline">
            Read all stories
          </Link>
        </FadeUp>
        <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col justify-between rounded-2xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <Quote size={24} className="text-g3/60" />
                  <blockquote className="mt-3 text-mut">{t.text}</blockquote>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 font-semibold text-g">
                  {t.name}
                  <span className="block text-sm font-normal text-mut">{t.role}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-line bg-white px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <FadeUp className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-g2">Common Questions</span>
            <h2 className="mt-1 text-3xl text-g md:text-4xl">Frequently asked questions</h2>
          </FadeUp>
          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="overflow-hidden rounded-xl border border-line bg-cream/50">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-g transition hover:bg-sage/60"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-g2 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-line/70 bg-white px-5 py-4 text-sm text-mut">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#072719] via-g to-g2 px-5 py-20 text-center text-white">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
        <FadeUp className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-5xl">See the land for yourself.</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/80">
            Pick an estate and a time. Our team will confirm your physical or virtual site inspection.
          </p>
          <button
            onClick={() => openInspection()}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-o px-8 py-4 font-bold text-white shadow-xl shadow-black/25 transition hover:bg-o2"
          >
            <Calendar size={18} /> Book an inspection
          </button>
        </FadeUp>
      </section>
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calculator, Calendar, Check, ChevronDown, Compass, FileCheck2, Globe2, MapPin, Quote, ShieldCheck, Sparkles, Video, Wallet } from "lucide-react";
import EstateCard from "../components/EstateCard.jsx";
import FloatingShapes from "../components/FloatingShapes.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { AnimatedCounter, FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { PaymentCalculatorWidget } from "../components/PaymentCalculatorModal.jsx";
import { useModals } from "../components/ModalContext.jsx";
import useEstates from "../hooks/useEstates.js";
import { FAQS, PROCESS_STEPS, TESTIMONIALS } from "../data/site.js";
import useHero from "../hooks/useHero.js";

const WHY = [
  { icon: ShieldCheck, title: "Verified titles", desc: "Estates come with CofO and RofO, with approvals you can verify independently." },
  { icon: Wallet, title: "Flexible payment plans", desc: "Tailored installment plans that suit individuals, families and diaspora investors." },
  { icon: Compass, title: "Guidance at every step", desc: "From inquiry and site inspection to documentation and physical allocation." },
];

export default function Home() {
  const { openInspection, openQuickView } = useModals();
  const [openFaq, setOpenFaq] = useState(0);
  const ESTATES = useEstates();
  const featured =
    ESTATES.find((e) => e.featured) ??
    ESTATES.find((e) => e.slug === "keystone") ??
    ESTATES[0];
  const plotSizes = featured?.kind === "plot" ? featured.options.map((o) => parseInt(o.size)).filter(Boolean) : [];
  const sizeRange = plotSizes.length ? `${Math.min(...plotSizes)} – ${Math.max(...plotSizes)} sqm` : null;
  const stateCount = new Set(ESTATES.map((e) => e.state)).size;
  const hero = useHero("home");

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <SeoHead jsonLd={faqLd} />
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-linear-to-br from-[#062216] via-g to-g2 px-5 py-20 text-white md:py-28">
        {hero && (
          <>
            <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-br from-[#062216]/90 via-g/80 to-g2/65" />
          </>
        )}
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
        <FloatingShapes variant="hero" />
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
              <span className="bg-linear-to-r from-mint to-g3 bg-clip-text text-transparent">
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
          {featured && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="hidden lg:col-span-5 lg:block"
            >
              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-o px-3 py-1 text-xs font-bold text-white">Featured Estate</span>
                  <span className="text-xs font-semibold text-mint">{featured.kind === "plot" ? "Buy & Build" : "Ready units"}</span>
                </div>
                <h2 className="mt-4 text-3xl text-white">{featured.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-mint">
                  <MapPin size={15} /> {featured.location}
                </p>
                <p className="mt-3 text-sm text-white/80">{featured.note ?? featured.tagline}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-black/20 p-4">
                  <div>
                    <p className="text-xs text-white/65">Starting from</p>
                    <p className="font-serif text-2xl font-bold text-o">{featured.options[0].price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/65">{sizeRange ? "Plot sizes" : "Options"}</p>
                    <p className="font-serif text-xl font-semibold text-white">
                      {sizeRange ?? `${featured.options.length} unit types`}
                    </p>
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
          )}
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
              <AnimatedCounter to={ESTATES.length} />
            </p>
            <p className="mt-1 text-sm text-mut">
              Estates across {stateCount === 1 ? "one state" : stateCount === 2 ? "two states" : `${stateCount} states`}
            </p>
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

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 md:gap-12 lg:gap-16 md:grid-cols-2 items-center">
          <FadeUp>
            <div className="group relative pb-5 pr-3 sm:pr-6">
              <div className="pointer-events-none absolute -bottom-2 left-4 right-8 top-4 rounded-2xl bg-linear-to-br from-mint to-sage ring-1 ring-g3/20" />
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-line">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
                  alt="Contemporary luxury home surrounded by greenery"
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#062216]/65 via-transparent to-black/10" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-g shadow-sm backdrop-blur-sm">
                  <Sparkles size={13} className="text-o" /> Abuja & Ogun Estates
                </span>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="absolute bottom-0 right-0 max-w-60 rounded-xl border border-white/15 bg-linear-to-br from-g to-g2 p-4 shadow-2xl"
              >
                <strong className="font-serif text-xl text-o">Your next chapter</strong>
                <span className="mt-1 block text-xs leading-relaxed text-white/90">
                  Begins with the right place.
                </span>
              </motion.div>
            </div>
          </FadeUp>
          <FadeUp delay={0.1}>
            <span className="text-xs font-bold uppercase tracking-wider text-g2">Welcome to Greenpasture Homes</span>
            <h2 className="mt-1 text-3xl text-g md:text-4xl">More than property. A place for possibility.</h2>
            <p className="mt-4 text-mut">At Greenpasture Homes, we believe a home or property is more than a transaction. It is a foundation for family, opportunity, security and long-term growth.</p>
            <p className="mt-4 text-mut">We are committed to helping individuals, families and investors explore property opportunities with clarity, care and confidence.</p>
            <ul className="mt-6 space-y-2.5 text-mut">
              <li className="flex items-start gap-3"><Check className="text-o shrink-0 mt-0.75" size={18} /> Thoughtful property recommendations</li>
              <li className="flex items-start gap-3"><Check className="text-o shrink-0 mt-0.75" size={18} /> Clear information throughout your journey</li>
              <li className="flex items-start gap-3"><Check className="text-o shrink-0 mt-0.75" size={18} /> Personalised support from enquiry to inspection</li>
            </ul>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-g3 px-7 py-3.5 font-bold text-white shadow-lg shadow-o/25 transition hover:bg-o2">
              Get to Know Us <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Estates */}
      <section className="relative overflow-hidden">
        <FloatingShapes variant="light" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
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
        </div>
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

      {/* Our Experience & Commitment */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <FadeUp className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-g2">Proven Track Record</span>
            <h2 className="mt-1 text-3xl text-g md:text-4xl">Our Experience</h2>
            <p className="mt-4 text-mut">
              Built on years of hands-on real estate development experience, Greenpasture Homes understands what truly matters to homeowners and investors: quality, trust, value, and timely delivery. Our expertise covers the development of well-planned residential estates and investment-ready properties in strategic locations within Abuja, designed to meet modern living standards.
            </p>
            <p className="mt-4 text-mut">
              Backed by a diverse and highly skilled team of professionals, engineers, and project managers, we work with clients and investors from different backgrounds, offering clarity, transparency, and a deep understanding of their unique needs every step of the way.
            </p>

            <div className="mt-7 rounded-2xl border-l-4 border-g3 bg-sage/75 p-6 ring-1 ring-line">
              <h3 className="text-xl text-g">Our Commitment</h3>
              <p className="mt-2 text-sm text-ink/85">
                At Greenpasture Homes, we value transparency, responsiveness, and trust. Every enquiry is treated with the attention and respect it deserves.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#072719] via-g to-g2 p-8 text-white shadow-2xl">
              <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
              <div className="relative">
                <Quote size={34} className="text-o" />
                <blockquote className="mt-4 font-serif text-2xl leading-snug text-white md:text-3xl">
                  “Excellence isn’t just our standard—it’s where we begin.”
                </blockquote>
                <div className="mt-6 flex items-center gap-4 border-t border-white/15 pt-5">
                  <img
                    src="/OLUWALE-OLOYEDE-683x1024.jpg"
                    alt="Oluwale Oloyede, Founder & CEO"
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-o"
                  />
                  <div>
                    <p className="font-serif text-lg font-semibold text-white">Oluwale Oloyede</p>
                    <p className="text-xs font-medium text-mint">Founder & CEO</p>
                  </div>
                </div>
                <p className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-center text-xs font-semibold tracking-wide text-mint backdrop-blur-sm">
                  Greenpasture Homes · Building with Purpose. Delivering with Integrity.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Diaspora Investing */}
      <section className="border-y border-line bg-sage/65 px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-g">
                <Globe2 size={14} /> Diaspora Investors
              </span>
              <h2 className="mt-3 text-3xl text-g md:text-4xl">
                Investing from the UK, US, Europe, or anywhere?
              </h2>
              <p className="mt-3 text-mut">
                We make buying land and homes in Nigeria effortless and transparent from abroad—no guesswork, no hidden fees.
              </p>
              <button
                type="button"
                onClick={() => openInspection()}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-g px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-g2"
              >
                <Video size={17} /> Book a live virtual tour
              </button>
            </FadeUp>

            <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                { icon: Video, title: "Live video inspections", desc: "Walk the estate in real time via WhatsApp or Zoom with our site engineers." },
                { icon: FileCheck2, title: "Digital title verification", desc: "Review CofO, RofO, and FCDA approvals before making any commitment." },
                { icon: Wallet, title: "Structured milestones", desc: "Spread payments over 3 to 18 months with official receipts at every step." },
                { icon: ShieldCheck, title: "Proxy or direct allocation", desc: "Authorise a trusted representative or receive digital allocation updates." },
              ].map(({ icon: Icon, title, desc }) => (
                <StaggerItem key={title}>
                  <div className="h-full rounded-2xl bg-white p-5 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-g2">
                      <Icon size={20} />
                    </div>
                    <h3 className="mt-3 text-lg text-g">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-mut">{desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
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
      <section className="relative overflow-hidden bg-linear-to-br from-[#072719] via-g to-g2 px-5 py-20 text-center text-white">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
        <FloatingShapes variant="dark" />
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
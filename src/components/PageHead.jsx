import { motion } from "framer-motion";
import useHero from "../hooks/useHero.js";

export default function PageHead({ title, badge, hero, children }) {
  const heroUrl = useHero(hero);

  return (
    <div className="relative overflow-hidden bg-linear-to-br from-[#072719] via-g to-g2 px-5 py-16 text-white md:py-20">
      {heroUrl && (
        <>
          <img src={heroUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-br from-[#072719]/90 via-g/80 to-g2/70" />
        </>
      )}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-g3/20 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-5xl"
      >
        {badge && (
          <span className="mb-3 inline-block rounded-full bg-g3/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-mint ring-1 ring-g3/40">
            {badge}
          </span>
        )}
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg text-white/80">{children}</p>}
      </motion.div>
    </div>
  );
}

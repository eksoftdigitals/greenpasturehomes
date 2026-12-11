import { motion } from "framer-motion";

const float = (y = 14, duration = 7, delay = 0) => ({
  animate: {
    y: [-y / 2, y / 2, -y / 2],
    rotate: [0, 3, -2, 0],
  },
  transition: {
    duration,
    delay,
    repeat: Infinity,
    ease: "easeInOut",
  },
});

export default function FloatingShapes({ variant = "hero" }) {
  if (variant === "hero") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        {/* Concentric architectural ring — top right */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-dashed border-mint/20 md:h-[420px] md:w-[420px]"
        >
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-o/70 shadow-sm shadow-o" />
        </motion.div>

        {/* Floating rotated blueprint diamond — left */}
        <motion.div
          {...float(18, 8, 0.4)}
          className="absolute left-[4%] top-[18%] hidden h-16 w-16 rotate-45 rounded-xl border border-g3/30 bg-g3/5 backdrop-blur-[1px] md:block"
        />

        {/* Overlapping architectural frames — bottom right */}
        <motion.div
          {...float(14, 9, 1)}
          className="absolute bottom-12 right-[6%] hidden h-28 w-28 rounded-2xl border border-white/15 bg-white/[0.03] lg:block"
        >
          <div className="absolute -bottom-3 -right-3 h-14 w-14 rounded-xl border border-o/35" />
        </motion.div>

        {/* Minimalist floating hexagon / octagon accent — center-top */}
        <motion.svg
          {...float(12, 7.5, 0.8)}
          viewBox="0 0 64 64"
          className="absolute left-[44%] top-12 hidden h-12 w-12 text-mint/20 md:block"
          fill="none"
        >
          <polygon
            points="32,4 58,18 58,46 32,60 6,46 6,18"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </motion.svg>

        {/* Small geometric accent nodes */}
        <motion.span
          {...float(10, 5.5, 0)}
          className="absolute bottom-[22%] left-[12%] h-3 w-3 rotate-45 rounded-[3px] bg-o/60"
        />
        <motion.span
          {...float(12, 6.5, 1.5)}
          className="absolute right-[32%] top-[24%] h-2.5 w-2.5 rounded-full bg-mint/45"
        />
      </div>
    );
  }

  if (variant === "light") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
        {/* Soft architectural ring — top left */}
        <motion.div
          {...float(16, 9, 0)}
          className="absolute -left-16 top-12 h-48 w-48 rounded-full border border-g3/20 bg-mint/15"
        />

        {/* Tilted blueprint square — top right */}
        <motion.div
          {...float(14, 8, 0.6)}
          className="absolute right-[5%] top-16 hidden h-20 w-20 rotate-12 rounded-2xl border border-g2/15 bg-sage/60 md:block"
        >
          <div className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-o/40" />
        </motion.div>

        {/* Architectural hexagon — bottom right */}
        <motion.svg
          {...float(15, 10, 1.2)}
          viewBox="0 0 80 80"
          className="absolute -bottom-6 right-[14%] hidden h-24 w-24 text-g2/10 lg:block"
          fill="none"
        >
          <polygon
            points="40,5 72,22 72,58 40,75 8,58 8,22"
            stroke="currentColor"
            strokeWidth="2"
          />
        </motion.svg>

        {/* Small diamond accent — bottom left */}
        <motion.span
          {...float(10, 6, 0.3)}
          className="absolute bottom-14 left-[8%] h-3.5 w-3.5 rotate-45 rounded-xs border border-o/40 bg-o/15"
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Dark CTA balanced architectural rings */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
        className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full border border-dashed border-mint/20"
      />
      <motion.div
        {...float(16, 8, 0.5)}
        className="absolute right-[8%] top-10 hidden h-20 w-20 rotate-45 rounded-2xl border border-o/30 bg-o/5 md:block"
      />
      <motion.div
        {...float(12, 7, 1)}
        className="absolute left-[10%] top-12 hidden h-12 w-12 rounded-xl border border-white/15 md:block"
      />
      <motion.span
        {...float(10, 6, 0.2)}
        className="absolute bottom-12 right-[18%] h-3 w-3 rounded-full bg-g3/50"
      />
    </div>
  );
}

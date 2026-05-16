import { motion } from "framer-motion";
import { STATS } from "../data";
import { fadeUp, stagger, useDark } from "../hooks";
import { CTAButton } from "./ui";

export function Hero() {
  const dark = useDark();
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16"
      aria-label="Hero"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 hero-grid" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full z-0 pointer-events-none bg-amber-400/[0.05] blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase bg-amber-400/10 text-amber-400 border border-amber-400/30">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-amber-400" />
              Available for new projects
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className={[
              "text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight font-display",
              dark ? "text-slate-100" : "text-slate-900",
            ].join(" ")}
          >
            We Build{" "}
            <span className="inline-block bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
              Digital
            </span>
            <br />
            Experiences
            <br />
            <span className={dark ? "text-slate-600" : "text-slate-400"}>
              That Convert
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            className={[
              "max-w-xl text-lg sm:text-xl leading-relaxed",
              dark ? "text-slate-400" : "text-slate-500",
            ].join(" ")}
          >
            From pixel-perfect landing pages to full-scale business websites —
            we craft fast, beautiful, and accessible web experiences that grow
            your business.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-4 justify-center"
          >
            <CTAButton onClick={() => scrollTo("contact")}>
              Start a project →
            </CTAButton>
            <motion.button
              onClick={() => scrollTo("work")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={[
                "inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
                dark
                  ? "border-white/10 text-slate-200 hover:border-amber-400/40"
                  : "border-slate-300 text-slate-700 hover:border-amber-400/60",
              ].join(" ")}
            >
              View our work
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className={[
              "flex flex-wrap gap-8 justify-center mt-4 pt-8 border-t w-full",
              dark ? "border-white/8" : "border-slate-200",
            ].join(" ")}
          >
            {STATS.map(({ num, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-black text-amber-400 font-display">
                  {num}
                </p>
                <p
                  className={[
                    "text-xs mt-0.5",
                    dark ? "text-slate-500" : "text-slate-500",
                  ].join(" ")}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span
          className={[
            "text-xs tracking-widest uppercase",
            dark ? "text-slate-600" : "text-slate-400",
          ].join(" ")}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-6 rounded-full bg-gradient-to-b from-amber-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}

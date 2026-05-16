import { motion } from "framer-motion";

// ─── Section Label ────────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <span className="h-px w-6 bg-amber-400" />
      <span className="text-xs font-semibold tracking-widest uppercase text-amber-400">
        {children}
      </span>
    </div>
  );
}

// ─── CTA Button ───────────────────────────────────────────────────────────────
export function CTAButton({
  children,
  onClick,
  variant = "primary",
  className = "",
}) {
  const isPrimary = variant === "primary";
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={[
        "relative inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2",
        isPrimary
          ? "bg-amber-400 text-slate-900 shadow-[0_0_32px_rgba(245,158,11,0.25)] hover:bg-amber-300"
          : "bg-transparent border border-white/10 text-slate-100 hover:border-amber-400/40 dark:text-slate-100",
        className,
      ].join(" ")}
    >
      {children}
    </motion.button>
  );
}

// ─── Dark Mode Toggle ─────────────────────────────────────────────────────────
export function DarkToggle({ dark, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={[
        "relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
        dark
          ? "bg-amber-400/20 border border-amber-400/40"
          : "bg-slate-200 border border-slate-300",
      ].join(" ")}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={[
          "absolute top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs",
          dark
            ? "left-6 bg-amber-400 text-slate-900"
            : "left-0.5 bg-white text-slate-700 shadow",
        ].join(" ")}
      >
        {dark ? "🌙" : "☀️"}
      </motion.span>
    </motion.button>
  );
}

// ─── Font Loader Component ────────────────────────────────────────────────────
import { useFontLoader } from "../hooks";

export function FontLoader() {
  useFontLoader();
  return null;
}

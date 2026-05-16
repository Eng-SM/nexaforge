import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BRAND } from "../data";
import { CTAButton, DarkToggle } from "./ui";

export function Navbar({ dark, onToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = ["services", "work", "contact"];

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main navigation"
        className={[
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? dark
              ? "bg-slate-950/90 backdrop-blur-xl border-b border-white/8"
              : "bg-white/90 backdrop-blur-xl border-b border-slate-200"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            aria-label="Go to top"
          >
            <span className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-black bg-amber-400 text-slate-900">
              N
            </span>
            <span
              className={[
                "text-sm font-bold tracking-tight hidden sm:block font-display",
                dark ? "text-slate-100" : "text-slate-900",
              ].join(" ")}
            >
              {BRAND.name}
            </span>
          </button>

          {/* Desktop links + toggle */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={[
                  "text-sm capitalize font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded",
                  dark
                    ? "text-slate-400 hover:text-slate-100"
                    : "text-slate-500 hover:text-slate-900",
                ].join(" ")}
              >
                {link}
              </button>
            ))}
            <DarkToggle dark={dark} onToggle={onToggle} />
          </div>

          <div className="hidden md:flex items-center gap-3">
            <CTAButton onClick={() => scrollTo("contact")}>
              Start a project →
            </CTAButton>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-3">
            <DarkToggle dark={dark} onToggle={onToggle} />
            <button
              className="p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <div className="w-5 flex flex-col gap-1.5">
                <motion.span
                  animate={
                    menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                  }
                  className={[
                    "block h-0.5 w-full rounded",
                    dark ? "bg-slate-100" : "bg-slate-900",
                  ].join(" ")}
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className={[
                    "block h-0.5 w-full rounded",
                    dark ? "bg-slate-100" : "bg-slate-900",
                  ].join(" ")}
                />
                <motion.span
                  animate={
                    menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                  }
                  className={[
                    "block h-0.5 w-full rounded",
                    dark ? "bg-slate-100" : "bg-slate-900",
                  ].join(" ")}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className={[
              "fixed top-16 left-0 right-0 z-40 md:hidden py-6 px-6 flex flex-col gap-4 border-b",
              dark
                ? "bg-slate-950/97 backdrop-blur-xl border-white/8"
                : "bg-white/97 backdrop-blur-xl border-slate-200",
            ].join(" ")}
            role="navigation"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className={[
                  "text-base capitalize font-medium text-left py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded",
                  dark ? "text-slate-400" : "text-slate-600",
                ].join(" ")}
              >
                {link}
              </button>
            ))}
            <CTAButton
              onClick={() => scrollTo("contact")}
              className="w-fit mt-2"
            >
              Start a project →
            </CTAButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

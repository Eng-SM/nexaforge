import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BRAND, OFFERINGS, PROJECTS, SERVICES } from "../data";
import { fadeUp, scaleIn, stagger, useDark, useReveal } from "../hooks";
import { CTAButton, SectionLabel } from "./ui";

// ─── Services ─────────────────────────────────────────────────────────────────
export function Services() {
  const dark = useDark();
  const [ref, inView] = useReveal();

  return (
    <section
      id="services"
      ref={ref}
      className={[
        "py-28 px-6 border-t",
        dark ? "border-white/8" : "border-slate-200",
      ].join(" ")}
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>What we do</SectionLabel>
          </motion.div>
          <motion.h2
            id="services-heading"
            variants={fadeUp}
            className={[
              "text-4xl md:text-5xl font-black mb-4 font-display",
              dark ? "text-slate-100" : "text-slate-900",
            ].join(" ")}
          >
            Built for performance,
            <br />
            <span className={dark ? "text-slate-600" : "text-slate-400"}>
              designed to impress
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className={[
              "max-w-lg text-lg mb-16",
              dark ? "text-slate-400" : "text-slate-500",
            ].join(" ")}
          >
            Every site we build is optimized from the ground up — speed,
            accessibility, and aesthetics working in harmony.
          </motion.p>

          <motion.div variants={stagger} className="grid md:grid-cols-3 gap-6">
            {SERVICES.map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                variants={scaleIn}
                className={[
                  "group relative p-8 rounded-2xl border transition-all duration-300 cursor-default hover:-translate-y-1",
                  dark
                    ? "bg-slate-900 border-white/8 hover:border-amber-400/30 hover:bg-slate-800/80"
                    : "bg-white border-slate-200 hover:border-amber-400/50 hover:shadow-lg",
                ].join(" ")}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5 bg-amber-400/10"
                  aria-hidden="true"
                >
                  {icon}
                </div>
                <h3
                  className={[
                    "text-lg font-bold mb-2 font-display",
                    dark ? "text-slate-100" : "text-slate-900",
                  ].join(" ")}
                >
                  {title}
                </h3>
                <p
                  className={[
                    "text-sm leading-relaxed",
                    dark ? "text-slate-400" : "text-slate-500",
                  ].join(" ")}
                >
                  {desc}
                </p>
                <div
                  className="absolute bottom-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Offerings ────────────────────────────────────────────────────────────────
export function Offerings() {
  const dark = useDark();
  const [ref, inView] = useReveal();

  return (
    <section
      ref={ref}
      className={[
        "py-28 px-6 border-t",
        dark ? "border-white/8" : "border-slate-200",
      ].join(" ")}
      aria-labelledby="offerings-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
            <div>
              <motion.div variants={fadeUp}>
                <SectionLabel>Our services</SectionLabel>
              </motion.div>
              <motion.h2
                id="offerings-heading"
                variants={fadeUp}
                className={[
                  "text-4xl md:text-5xl font-black font-display",
                  dark ? "text-slate-100" : "text-slate-900",
                ].join(" ")}
              >
                Everything you need
                <br />
                <span className={dark ? "text-slate-600" : "text-slate-400"}>
                  to go live
                </span>
              </motion.h2>
            </div>
            <motion.p
              variants={fadeUp}
              className={[
                "max-w-xs text-sm leading-relaxed md:text-right",
                dark ? "text-slate-400" : "text-slate-500",
              ].join(" ")}
            >
              We handle design, development, and delivery so you can focus on
              what matters — your business.
            </motion.p>
          </div>

          <motion.div
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {OFFERINGS.map(({ icon, title, desc, tag }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className={[
                  "relative flex flex-col gap-4 p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1",
                  dark
                    ? "bg-slate-900 border-white/8 hover:border-amber-400/30"
                    : "bg-white border-slate-200 hover:border-amber-400/50 hover:shadow-lg",
                ].join(" ")}
              >
                {tag && (
                  <span className="absolute -top-3 left-4 text-xs font-semibold px-3 py-0.5 rounded-full bg-amber-400 text-slate-900">
                    {tag}
                  </span>
                )}
                <span className="text-2xl text-amber-400" aria-hidden="true">
                  {icon}
                </span>
                <h3
                  className={[
                    "text-base font-bold font-display",
                    dark ? "text-slate-100" : "text-slate-900",
                  ].join(" ")}
                >
                  {title}
                </h3>
                <p
                  className={[
                    "text-sm leading-relaxed flex-1",
                    dark ? "text-slate-400" : "text-slate-500",
                  ].join(" ")}
                >
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────
export function Portfolio() {
  const dark = useDark();
  const [ref, inView] = useReveal();

  return (
    <section
      id="work"
      ref={ref}
      className={[
        "py-28 px-6 border-t",
        dark ? "border-white/8" : "border-slate-200",
      ].join(" ")}
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Selected work</SectionLabel>
          </motion.div>
          <motion.h2
            id="portfolio-heading"
            variants={fadeUp}
            className={[
              "text-4xl md:text-5xl font-black mb-16 font-display",
              dark ? "text-slate-100" : "text-slate-900",
            ].join(" ")}
          >
            Projects we're proud of
          </motion.h2>

          <motion.div variants={stagger} className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map(
              ({
                title,
                category,
                desc,
                colorDark,
                colorLight,
                accent,
                badge,
                year,
              }) => (
                <motion.article
                  key={title}
                  variants={scaleIn}
                  className={[
                    "group rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1",
                    dark
                      ? "border-white/8 hover:border-white/20"
                      : "border-slate-200 hover:border-slate-300 hover:shadow-xl",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "h-48 w-full relative overflow-hidden flex items-end p-5 bg-gradient-to-br",
                      dark ? colorDark : colorLight,
                    ].join(" ")}
                    aria-hidden="true"
                  >
                    <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/10 to-transparent" />
                    <div
                      className={[
                        "absolute top-5 right-5 text-3xl font-black opacity-10 font-display",
                        accent,
                      ].join(" ")}
                    >
                      {year}
                    </div>
                    <span
                      className={[
                        "relative z-10 text-xs font-semibold px-3 py-1 rounded-full",
                        badge,
                      ].join(" ")}
                    >
                      {category}
                    </span>
                  </div>
                  <div className={dark ? "p-6 bg-slate-900" : "p-6 bg-white"}>
                    <h3
                      className={[
                        "text-lg font-bold mb-2 font-display",
                        dark ? "text-slate-100" : "text-slate-900",
                      ].join(" ")}
                    >
                      {title}
                    </h3>
                    <p
                      className={[
                        "text-sm leading-relaxed",
                        dark ? "text-slate-400" : "text-slate-500",
                      ].join(" ")}
                    >
                      {desc}
                    </p>
                  </div>
                </motion.article>
              ),
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
export function Contact() {
  const dark = useDark();
  const [ref, inView] = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const inputBase = [
    "w-full px-4 py-3 rounded-xl text-sm transition-all duration-150 outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-0",
    dark
      ? "bg-white/4 border text-slate-100"
      : "bg-slate-50 border text-slate-900",
  ].join(" ");

  const inputBorder = (field) =>
    errors[field]
      ? "border-red-400"
      : dark
        ? "border-white/10 focus:border-amber-400"
        : "border-slate-200 focus:border-amber-400";

  const infoItems = [
    { icon: "✉", label: "Email", value: BRAND.email },
    { icon: "⚡", label: "Response time", value: "Within 24 hours" },
    { icon: "🌍", label: "Location", value: "Remote — Worldwide" },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={[
        "py-28 px-6 border-t",
        dark ? "border-white/8" : "border-slate-200",
      ].join(" ")}
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Get in touch</SectionLabel>
          </motion.div>
          <motion.h2
            id="contact-heading"
            variants={fadeUp}
            className={[
              "text-4xl md:text-5xl font-black mb-6 font-display",
              dark ? "text-slate-100" : "text-slate-900",
            ].join(" ")}
          >
            Let's build
            <br />
            something great
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className={[
              "text-lg leading-relaxed mb-8",
              dark ? "text-slate-400" : "text-slate-500",
            ].join(" ")}
          >
            Have a project in mind? We'd love to hear about it. Drop us a
            message and we'll get back to you within 24 hours.
          </motion.p>
          <motion.div variants={fadeUp} className="space-y-4">
            {infoItems.map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0 bg-amber-400/10"
                  aria-hidden="true"
                >
                  {icon}
                </div>
                <div>
                  <p
                    className={[
                      "text-xs",
                      dark ? "text-slate-600" : "text-slate-400",
                    ].join(" ")}
                  >
                    {label}
                  </p>
                  <p
                    className={[
                      "text-sm font-medium",
                      dark ? "text-slate-200" : "text-slate-800",
                    ].join(" ")}
                  >
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className={[
                  "flex flex-col items-center text-center gap-5 py-16 px-8 rounded-2xl border border-amber-400/30",
                  dark ? "bg-slate-900" : "bg-white shadow-lg",
                ].join(" ")}
                role="alert"
                aria-live="polite"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl bg-amber-400/10"
                  aria-hidden="true"
                >
                  ✓
                </motion.div>
                <h3
                  className={[
                    "text-2xl font-black font-display",
                    dark ? "text-slate-100" : "text-slate-900",
                  ].join(" ")}
                >
                  Message sent!
                </h3>
                <p
                  className={[
                    "text-sm",
                    dark ? "text-slate-400" : "text-slate-500",
                  ].join(" ")}
                >
                  Thanks for reaching out. We'll be in touch within 24 hours.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-sm font-medium underline underline-offset-4 text-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                exit={{ opacity: 0 }}
                className={[
                  "p-8 rounded-2xl border space-y-5",
                  dark
                    ? "bg-slate-900 border-white/8"
                    : "bg-white border-slate-200 shadow-lg",
                ].join(" ")}
              >
                {[
                  {
                    id: "name",
                    label: "Full name",
                    type: "text",
                    autoComplete: "name",
                    placeholder: "Jane Smith",
                  },
                  {
                    id: "email",
                    label: "Email address",
                    type: "email",
                    autoComplete: "email",
                    placeholder: "jane@company.com",
                  },
                ].map(({ id, label, type, autoComplete, placeholder }) => (
                  <div key={id}>
                    <label
                      htmlFor={id}
                      className={[
                        "block text-xs font-semibold mb-2 tracking-wide uppercase",
                        dark ? "text-slate-400" : "text-slate-500",
                      ].join(" ")}
                    >
                      {label}{" "}
                      <span className="text-amber-400" aria-label="required">
                        *
                      </span>
                    </label>
                    <input
                      id={id}
                      type={type}
                      autoComplete={autoComplete}
                      value={form[id]}
                      onChange={(e) => handleChange(id, e.target.value)}
                      placeholder={placeholder}
                      aria-required="true"
                      aria-invalid={!!errors[id]}
                      aria-describedby={errors[id] ? `${id}-error` : undefined}
                      className={[inputBase, inputBorder(id)].join(" ")}
                    />
                    {errors[id] && (
                      <p
                        id={`${id}-error`}
                        className="mt-1.5 text-xs text-red-400"
                        role="alert"
                      >
                        {errors[id]}
                      </p>
                    )}
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className={[
                      "block text-xs font-semibold mb-2 tracking-wide uppercase",
                      dark ? "text-slate-400" : "text-slate-500",
                    ].join(" ")}
                  >
                    Your message{" "}
                    <span className="text-amber-400" aria-label="required">
                      *
                    </span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Tell us about your project..."
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={[
                      inputBase,
                      inputBorder("message"),
                      "resize-none",
                    ].join(" ")}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <CTAButton
                  onClick={handleSubmit}
                  className="w-full justify-center"
                >
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="inline-block w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full"
                        aria-hidden="true"
                      />
                      Sending...
                    </span>
                  ) : (
                    "Send message →"
                  )}
                </CTAButton>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
export function Footer() {
  const dark = useDark();
  const year = new Date().getFullYear();
  const socials = [
    { href: "#", label: "Twitter / X", icon: "𝕏" },
    { href: "#", label: "LinkedIn", icon: "in" },
    { href: "#", label: "GitHub", icon: "gh" },
  ];

  return (
    <footer
      className={[
        "px-6 py-12 border-t",
        dark ? "border-white/8" : "border-slate-200",
      ].join(" ")}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span
            className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-black bg-amber-400 text-slate-900"
            aria-hidden="true"
          >
            N
          </span>
          <span
            className={[
              "text-sm font-bold font-display",
              dark ? "text-slate-100" : "text-slate-900",
            ].join(" ")}
          >
            {BRAND.name}
          </span>
          <span
            className={[
              "text-xs ml-1",
              dark ? "text-slate-600" : "text-slate-400",
            ].join(" ")}
          >
            — {BRAND.tagline}
          </span>
        </div>
        <p
          className={[
            "text-xs",
            dark ? "text-slate-600" : "text-slate-400",
          ].join(" ")}
        >
          © {year} {BRAND.name}. All rights reserved.
        </p>
        <nav
          aria-label="Social media links"
          className="flex items-center gap-4"
        >
          {socials.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className={[
                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 hover:text-amber-400 hover:border-amber-400/40",
                dark
                  ? "bg-slate-900 border-white/8 text-slate-400"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50",
              ].join(" ")}
            >
              {icon}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

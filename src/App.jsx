import { useState } from "react";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import {
  Contact,
  Footer,
  Offerings,
  Portfolio,
  Services,
} from "./components/sections";
import { FontLoader } from "./components/ui";
import { DarkCtx } from "./hooks";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <DarkCtx.Provider value={dark}>
      <FontLoader />
      <div
        className={[
          "grain min-h-screen overflow-x-hidden transition-colors duration-300",
          dark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        ].join(" ")}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded focus:text-sm font-semibold bg-amber-400 text-slate-900"
        >
          Skip to main content
        </a>

        <Navbar dark={dark} onToggle={() => setDark((d) => !d)} />

        <main id="main-content">
          <Hero />
          <Services />
          <Offerings />
          <Portfolio />
          <Contact />
        </main>

        <Footer />
      </div>
    </DarkCtx.Provider>
  );
}

import { MotionConfig } from "framer-motion";

import Intro from "./components/Intro";
import Background from "./components/Background";
import Cursor from "./components/Cursor";
import Ruler from "./components/Ruler";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Header from "./components/Header";
import SkillsMarquee from "./components/SkillsMarquee";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";

export default function App() {
  return (
    // reducedMotion="user" respects the OS "reduce motion" setting for all framer-motion animations
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[300] -translate-y-24 border border-ink bg-accent px-4 py-2 font-mono text-[12px] font-semibold uppercase text-on-accent transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* decorative / interactive chrome is hidden when the sheet is plotted (printed) */}
      <div className="print:hidden">
        <Intro />
        <Background />
        <Cursor />
        <Ruler />
        <Navbar />
        <CommandPalette />
      </div>
      <main id="main">
        <Header />
        <div className="print:hidden">
          <SkillsMarquee />
        </div>
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <div className="print:hidden">
        <ChatBot />
      </div>
    </MotionConfig>
  );
}

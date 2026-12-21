import { useState, useEffect } from "react";
import { personalInfo } from "./data";
import { downloadResume } from "./utils/resumeDownload";
import { Github, Linkedin, Terminal, Briefcase, Download, ArrowUp, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Modular Imports
import WelcomeScreen from "./components/WelcomeScreen";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectShowcase from "./components/ProjectShowcase";
import ExperienceSection from "./components/ExperienceSection";
import ResumeAnalyzerWidget from "./components/ResumeAnalyzerWidget";
import GuestbookComments from "./components/GuestbookComments";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [welcomeEntered, setWelcomeEntered] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [showcaseTab, setShowcaseTab] = useState<"projects" | "certs" | "skills">("projects");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync Tailwind dark class with state
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Handle scroll listeners for back-to-top button and active nav item
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ["home", "about", "showcase", "experience", "analyzer", "contact-form"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#080214] text-slate-100 transition-colors duration-300 font-sans selection:bg-[#9055ff]/35 selection:text-white">
      {/* 1. SPLASH SCREEN INTRO */}
      <AnimatePresence>
        {!welcomeEntered && (
          <WelcomeScreen onEnter={() => setWelcomeEntered(true)} />
        )}
      </AnimatePresence>

      {/* MAIN PORTFOLIO LAYOUT FRAME */}
      {welcomeEntered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col min-h-screen"
        >
          {/* Glass Navbar */}
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            onSelectShowcaseTab={setShowcaseTab}
          />

          {/* 2. HERO INTERACTIVE INTRO SECTION */}
          <header id="home" className="pt-32 pb-20 relative overflow-hidden select-none min-h-[95vh] flex items-center">
            {/* Glowing background shapes */}
            <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-[#7a22ff]/15 blur-[120px] animate-glow-pulse pointer-events-none" />
            <div className="absolute bottom-[10%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#bc11ff]/10 blur-[120px] animate-glow-pulse-reverse pointer-events-none" />

            {/* Background grid */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(ellipse at center, #9055ff 1px, transparent 1px)`,
                backgroundSize: "30px 30px"
              }}
            />

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Introductions, tags & social links */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#9055ff]/10 border border-[#9055ff]/20 text-[#a370ff] font-mono text-xs font-semibold"
                >
                  <Star className="w-3.5 h-3.5 fill-[#a370ff] stroke-[#a370ff]" />
                  <span>{personalInfo.educationLabel}</span>
                </motion.div>

                <div className="space-y-3">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg sm:text-xl font-display text-slate-200 font-semibold tracking-wide"
                  >
                    {personalInfo.name}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight pb-1 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-cyan-400 leading-tight"
                  >
                    {personalInfo.role}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-base sm:text-lg font-display text-indigo-200 font-medium leading-snug"
                  >
                    {personalInfo.headline}
                  </motion.p>
                </div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-slate-300 text-sm sm:text-base font-sans max-w-lg leading-relaxed pt-1"
                >
                  {personalInfo.subtitle}
                </motion.p>

                {/* Hashtag Tag clouds */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-2 pt-1.5"
                >
                  {[
                    "#Python",
                    "#MachineLearning",
                    "#ArtificialIntelligence",
                    "#ComputerVision",
                    "#YOLO",
                    "#OpenCV",
                    "#SQL"
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                {/* Quick Call to Action buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <button
                    onClick={() => {
                      setShowcaseTab("projects");
                      scrollToSection("showcase");
                    }}
                    className="py-3.5 px-7 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs font-sans uppercase tracking-wider cursor-pointer transition-all shadow-lg shadow-violet-600/30 flex items-center space-x-2"
                  >
                    <Briefcase className="w-4 h-4 shrink-0 text-violet-200" />
                    <span>View My Projects</span>
                  </button>

                  <button
                    onClick={downloadResume}
                    className="py-3.5 px-7 rounded-xl bg-transparent border border-violet-500/40 text-white hover:bg-violet-500/10 font-semibold text-xs font-sans uppercase tracking-wider cursor-pointer transition-all flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4 shrink-0 text-violet-400" />
                    <span>Download Resume</span>
                  </button>
                </motion.div>

                {/* Social media footer lines */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center space-x-3 pt-6 text-slate-400"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold text-slate-500">
                    Connect:
                  </span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 bg-white/5 text-slate-300 hover:text-white rounded-xl transition-all border border-white/5 hover:bg-white/10 shadow-lg"
                  >
                    <Github className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 bg-white/5 text-slate-300 hover:text-white rounded-xl transition-all border border-white/5 hover:bg-white/10 shadow-lg"
                  >
                    <Linkedin className="w-4.5 h-4.5" />
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Simulated ML Engineer Terminal */}
              <div className="lg:col-span-5 relative hidden lg:block">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 80, delay: 0.4 }}
                  className="rounded-3xl border border-white/5 bg-[#12072c]/80 backdrop-blur-md p-6 shadow-2xl relative"
                >
                  {/* Neon light effect */}
                  <div className="absolute top-[10%] left-[20%] w-48 h-48 rounded-full bg-[#7a22ff]/20 blur-3xl pointer-events-none" />

                  {/* Top terminal tab bar */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      ml_engineer_profile.py
                    </span>
                  </div>

                  {/* UI mock controls */}
                  <div className="space-y-4 font-mono text-[11px] text-slate-300">
                    <div className="p-4 rounded-xl bg-[#080214]/60 border border-white/5 space-y-2">
                      <p className="text-white font-bold text-xs">{">>> import ml_profile"}</p>
                      <p className="text-slate-400">{">>> candidate = ml_profile.load(\"Madina Praneeth\")"}</p>
                      <p className="text-[#a370ff]">{">>> print(candidate.focus)"}</p>
                      <p className="text-emerald-400 font-extrabold text-xs">
                        AI, Machine Learning, Computer Vision &amp; Python
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#080214]/60 border border-white/5 space-y-2 text-[10px]">
                      <p className="text-slate-400 font-bold border-b border-white/5 pb-1">
                        PORTFOLIO PROFILE SNAPSHOT:
                      </p>
                      <div className="flex justify-between">
                        <span>Education:</span>
                        <span className="text-[#a370ff]">B.Tech AI &amp; ML</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Core Stack:</span>
                        <span className="text-[#a370ff]">Python, SQL, YOLO, OpenCV</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Location:</span>
                        <span className="text-[#a370ff]">Andhra Pradesh, India</span>
                      </div>
                    </div>
                  </div>

                  {/* Signature indicator */}
                  <div className="mt-6 border-t border-white/5 pt-4 text-center">
                    <span className="text-[9px] font-mono text-slate-500 tracking-widest block font-bold uppercase">
                      AI &amp; ML PORTFOLIO // MADINA PRANEETH
                    </span>
                  </div>
                </motion.div>

                {/* Visual decoration widget */}
                <div className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-[#12072c] border border-white/10 shadow-lg text-center flex items-center space-x-2 animate-bounce">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-200">
                    Open to ML Opportunities
                  </span>
                </div>
              </div>
            </div>
          </header>

          {/* 3. PROFILE BIO, RESUME & ACADEMIC STATS TIMELINE */}
          <AboutSection />

          {/* 4. ACTIVE PORTFOLIO TABS SHOWCASE (PROJECTS, SKILLS, CERTIFICATIONS) */}
          <ProjectShowcase externalTab={showcaseTab} onTabChange={setShowcaseTab} />

          {/* 5. INTERNSHIP EXPERIENCE SECTION */}
          <ExperienceSection />

          {/* 6. INTERACTIVE ATS ANALYZER SIMULATOR */}
          <section className="py-24 max-w-7xl mx-auto px-6 relative select-none bg-slate-50 dark:bg-slate-950/20 border-y border-slate-150 dark:border-white/5">
            <div className="text-center mb-16">
              <p className="text-xs font-mono uppercase tracking-widest text-indigo-500 font-bold mb-2">
                05 / INTERACTIVE ATS DEMO
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 dark:text-white">
                AI Resume Analyzer Simulator
              </h2>
              <div className="w-12 h-1 bg-indigo-500 mx-auto mt-4 rounded-full" />
            </div>

            <ResumeAnalyzerWidget />
          </section>

          {/* 7. GUESTBOOK MESSAGING FEED */}
          <GuestbookComments />

          {/* 8. PRIVATE CONTACT FORM PIPELINE */}
          <ContactForm />

          {/* 9. FOOTER MINI BLOCK */}
          <footer className="py-10 border-t border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-slate-950 select-none">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-slate-500">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                  Madina Praneeth // Aspiring Machine Learning Engineer
                </span>
              </div>
              <p className="text-xs font-mono text-slate-500 text-center">
                Copyright © 2026 Madina Praneeth. {personalInfo.location}.
              </p>
            </div>
          </footer>

          {/* BACK-TO-TOP FLOAT BUTTON */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                title="Scroll back to Top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 cursor-pointer transition-all"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

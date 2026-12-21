import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onSelectShowcaseTab?: (tab: "projects" | "certs" | "skills") => void;
}

interface NavItem {
  id: string;
  label: string;
  scrollTarget: string;
  showcaseTab?: "projects" | "certs" | "skills";
}

export default function Navbar({
  darkMode,
  setDarkMode,
  activeSection,
  setActiveSection,
  onSelectShowcaseTab
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: NavItem[] = [
    { id: "home", label: "Home", scrollTarget: "home" },
    { id: "about", label: "About", scrollTarget: "about" },
    { id: "showcase", label: "Projects", scrollTarget: "showcase", showcaseTab: "projects" },
    { id: "skills", label: "Skills", scrollTarget: "showcase", showcaseTab: "skills" },
    { id: "experience", label: "Experience", scrollTarget: "experience" },
    { id: "analyzer", label: "ATS Demo", scrollTarget: "analyzer" },
    { id: "contact-form", label: "Contact", scrollTarget: "contact-form" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    setActiveSection(item.id);
    setIsOpen(false);
    if (item.showcaseTab && onSelectShowcaseTab) {
      onSelectShowcaseTab(item.showcaseTab);
    }
    const element = document.getElementById(item.scrollTarget);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-md py-4 border-b border-white/5 shadow-2xl shadow-indigo-950/20"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Name */}
        <button
          onClick={() => handleNavClick(navItems[0])}
          className="flex items-center space-x-2.5 font-display font-medium text-lg tracking-tight group cursor-pointer text-slate-800 dark:text-white"
        >
          <div className="p-2 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/25 group-hover:bg-indigo-500/30 transition-colors">
            <Terminal className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">
            praneeth.ml
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer font-sans ${
                activeSection === item.id
                  ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold"
                  : "text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-850 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Controls (Theme switch + Mob button) */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggler */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer border border-transparent dark:border-white/5"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-all cursor-pointer border border-transparent dark:border-white/5"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-slate-100 dark:border-white/5 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-lg text-white"
          >
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all block ${
                    activeSection === item.id
                      ? "bg-indigo-500/20 text-indigo-300 font-semibold border-l-4 border-indigo-500 pl-3"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

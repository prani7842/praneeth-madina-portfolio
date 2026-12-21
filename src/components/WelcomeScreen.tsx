import { motion } from "motion/react";
import { Terminal, Sparkles, ArrowRight } from "lucide-react";

interface WelcomeScreenProps {
  onEnter: () => void;
}

export default function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -80 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#080214] via-[#12052b] to-[#04010a] text-white select-none overflow-hidden"
    >
      {/* Abstract Glowing Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-[#7a22ff]/20 blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#bc11ff]/20 blur-[120px] animate-glow-pulse-reverse" />

      {/* Grid background overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04]" 
        style={{
          backgroundImage: `radial-gradient(#9055ff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative text-center px-4 max-w-2xl">
        {/* Animated Icon Group */}
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="inline-flex items-center justify-center space-x-3 p-4 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur"
        >
          <Terminal className="w-6 h-6 text-indigo-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
          <Sparkles className="w-5 h-5 text-purple-400" />
        </motion.div>

        {/* Dynamic Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-300 font-medium mb-3">
            portfolio launch environment
          </p>
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-200 leading-none mb-6">
            Hi, I'm Madina Praneeth
            <span className="block mt-4 text-2xl sm:text-4xl font-sans font-medium text-indigo-400">
              Aspiring Machine Learning Engineer
            </span>
          </h1>
        </motion.div>

        {/* Dynamic subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-slate-400 text-sm sm:text-base font-sans max-w-lg mx-auto mb-10 leading-relaxed"
        >
          Explore Python, Machine Learning, and Computer Vision solutions, practical projects, and verified certifications by <span className="text-indigo-300 font-semibold">Madina Praneeth</span>.
        </motion.p>

        {/* Call to action button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, type: "spring" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <button
            onClick={onEnter}
            className="group relative inline-flex items-center justify-center space-x-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-medium tracking-wide transition-all shadow-lg shadow-indigo-600/30 font-sans cursor-pointer overflow-hidden text-sm"
          >
            {/* Glossy hover reflection effect */}
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            
            <span>Discover Portfolio</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Footer Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 text-xs font-mono text-slate-500 pointer-events-none"
      >
        PRANI7842 // SEC_KEY_AUTHORIZED_2026
      </motion.div>
    </motion.div>
  );
}

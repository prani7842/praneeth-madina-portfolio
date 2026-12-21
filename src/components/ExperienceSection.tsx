import { motion } from "motion/react";
import { experiences } from "../data";
import { Briefcase, Building2, CheckCircle2 } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative select-none bg-[#09041a] border-t border-white/5">
      {/* Background radial effects */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-[#7a22ff]/10 blur-[130px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-[#bc11ff]/10 blur-[130px] animate-glow-pulse-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title Indicator */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300">
            Internship Experience
          </h2>
          <p className="text-sm font-sans text-slate-400 mt-2">
            Practical training, Python programming foundations, and problem-solving experience
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 hover:border-violet-500/30 shadow-2xl p-6 sm:p-8 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-5 mb-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 shrink-0">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                      {exp.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm font-mono text-indigo-400 mt-1">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>
                </div>

                <span className="self-start sm:self-center text-[10px] sm:text-xs font-mono uppercase font-bold px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                  {exp.type}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                  Key Responsibilities &amp; Learnings:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exp.description.map((item, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-[#0a0418]/60 border border-white/5 flex items-start space-x-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

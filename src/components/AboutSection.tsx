import { motion } from "motion/react";
import { personalInfo, educationHistory, projects, certifications } from "../data";
import { downloadResume } from "../utils/resumeDownload";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Github,
  Linkedin,
  Award,
  TrendingUp,
  Calendar,
  Download,
  User2,
  Sparkles
} from "lucide-react";

export default function AboutSection() {
  const stats = [
    {
      label: "Total Projects",
      value: String(projects.length),
      desc: "AI & Computer Vision projects",
      icon: <Briefcase className="w-5 h-5 text-indigo-400" />
    },
    {
      label: "Certifications Passed",
      value: String(certifications.length),
      desc: "Verified professional courses",
      icon: <Award className="w-5 h-5 text-purple-400" />
    },
    {
      label: "Practical Training",
      value: "1",
      desc: "EduSkills Foundation internship",
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />
    }
  ];

  return (
    <section id="about" className="py-24 relative select-none bg-[#09041a]">
      {/* Absolute glow balls */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#7a22ff]/10 blur-[130px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-[#bc11ff]/10 blur-[130px] animate-glow-pulse-reverse" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title Indicator block in purple gradient */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300">
            About Me
          </h2>
          <p className="text-sm font-sans text-slate-400 mt-2">
            Final-year B.Tech Artificial Intelligence &amp; Machine Learning student
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* TWO-COLUMN INTRO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* PROFILE CARD & BIO DETAILS (Left column) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center space-x-1.5 font-mono text-xs uppercase text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                <span>Open to ML &amp; AI Opportunities</span>
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
                Hello, I&apos;m <span className="text-indigo-400">{personalInfo.name}</span>
              </h3>
              <p className="text-lg font-mono text-slate-400">{personalInfo.role}</p>
            </div>

            <div className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed space-y-4">
              <p>{personalInfo.objective}</p>
            </div>

            {/* Education & Location Quick Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-white/5 bg-[#12072c]/70 flex items-start space-x-3">
                <GraduationCap className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Education</p>
                  <p className="text-xs font-sans text-white mt-0.5">{personalInfo.educationLabel}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-white/5 bg-[#12072c]/70 flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Location</p>
                  <p className="text-xs font-sans text-white mt-0.5">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Professional Interests */}
            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Professional Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AVATAR SILHOUETTE CARD (Right column) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full max-w-[340px] p-6 rounded-3xl border border-white/5 bg-[#130b2c]/80 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col items-center text-center"
            >
              {/* Decorative gradient overlay */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500" />

              {/* Outer glowing circular outline */}
              <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-cyan-400 shadow-lg shadow-violet-500/20 mb-6 flex items-center justify-center animate-float-slow">
                <div className="w-full h-full rounded-full bg-[#110724] flex items-center justify-center overflow-hidden">
                  <User2 className="w-20 h-20 text-indigo-300" />
                </div>
              </div>

              <h4 className="text-lg font-display font-bold text-white mb-1">
                {personalInfo.name}
              </h4>
              <p className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-semibold mb-1">
                {personalInfo.role}
              </p>
              <p className="text-[11px] font-sans text-slate-400 mb-4">
                {personalInfo.location}
              </p>

              {/* Direct links list inside the card */}
              <div className="flex items-center space-x-3 text-slate-400">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* RESUME DOWNLOAD SECTION */}
        <motion.div
          id="resume"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 hover:border-violet-500/20 shadow-xl backdrop-blur transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold">
              Resume &amp; Curriculum Vitae
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              Download Resume
            </h3>
            <p className="text-sm font-sans text-slate-300 leading-relaxed">
              Explore my educational background, technical skills, internship experience, and machine learning projects.
            </p>
          </div>

          <button
            onClick={downloadResume}
            className="inline-flex items-center space-x-2.5 py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs font-sans uppercase tracking-wider cursor-pointer transition-all shadow-lg shadow-indigo-600/25 shrink-0"
          >
            <Download className="w-4 h-4 shrink-0 text-indigo-200" />
            <span>Download Resume</span>
          </button>
        </motion.div>

        {/* METRICS ROW (3-Column Bento Grid below columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 shadow-xl text-center backdrop-blur transition-all duration-300"
            >
              <div className="inline-flex p-3 rounded-xl bg-white/5 border border-white/5 mb-4 text-center">
                {stat.icon}
              </div>
              <p className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-2">
                {stat.value}
              </p>
              <p className="text-sm font-bold text-white font-display">
                {stat.label}
              </p>
              <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* EDUCATION MILESTONES TIMELINE */}
        <div className="mt-24">
          <div className="flex items-center space-x-3 mb-10">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-display font-medium text-white">
              Academic Milestones Timeline
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationHistory.map((edu, ind) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: ind * 0.15 }}
                className="group relative p-6 rounded-2xl border border-white/5 bg-[#12072c]/60 shadow-lg backdrop-blur flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300"
              >
                {/* Badge Number indicator */}
                <span className="absolute top-4 right-4 font-mono text-[10px] font-extrabold text-slate-600">
                  0{ind + 1}
                </span>

                <div className="space-y-4">
                  <div>
                    <span className="inline-flex items-center space-x-1 font-mono text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      <span>{edu.timeline}</span>
                    </span>
                  </div>

                  <div>
                    <h4 className="font-display font-bold text-white text-base">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-sans text-slate-400 mt-1">
                      {edu.institution}
                    </p>
                    {edu.university && (
                      <p className="text-[10px] font-mono text-purple-400 px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded inline-block mt-1">
                        {edu.university}
                      </p>
                    )}
                  </div>
                </div>

                {/* Score panel inside card */}
                <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                  <span className="text-xs font-sans text-slate-400">Calculated Aggregate:</span>
                  <span className="text-sm font-mono font-bold text-emerald-400 block">
                    {edu.performance}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

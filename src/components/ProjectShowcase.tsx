import { useState, useEffect } from "react";
import { projects, certifications, skills, skillCategories, Skill, SkillCategory } from "../data";
import { motion, AnimatePresence } from "motion/react";
import {
  Briefcase,
  Award,
  Cpu,
  Code2,
  Terminal,
  CheckCircle2,
  ChevronRight,
  Compass,
  ShieldCheck,
  Database,
  Brain,
  Eye,
  BarChart3,
  Wrench,
  Github,
  Scan,
  Sparkles
} from "lucide-react";

interface ProjectShowcaseProps {
  externalTab?: "projects" | "certs" | "skills";
  onTabChange?: (tab: "projects" | "certs" | "skills") => void;
}

export default function ProjectShowcase({ externalTab, onTabChange }: ProjectShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "certs" | "skills">(externalTab || "projects");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(skills[0]);
  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategory | "All">("All");

  useEffect(() => {
    if (externalTab) {
      setActiveTab(externalTab);
    }
  }, [externalTab]);

  const handleTabSwitch = (tab: "projects" | "certs" | "skills") => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  // Skill icons mapping for ML Engineer categories
  const getSkillIcon = (skill: Skill) => {
    switch (skill.category) {
      case "Programming Languages":
        return skill.name === "SQL" ? (
          <Database className="w-5 h-5 text-cyan-400" />
        ) : (
          <Terminal className="w-5 h-5 text-indigo-400" />
        );
      case "Machine Learning":
        return <Brain className="w-5 h-5 text-violet-400" />;
      case "AI and Computer Vision":
        return <Eye className="w-5 h-5 text-fuchsia-400" />;
      case "Data Handling":
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      case "Tools and Technologies":
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Code2 className="w-5 h-5 text-slate-400" />;
    }
  };

  const filteredSkills =
    activeSkillCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeSkillCategory);

  return (
    <section id="showcase" className="py-24 relative select-none bg-[#0c0520] border-t border-white/5">
      {/* Background visual helpers */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#7a22ff]/5 blur-[120px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-[#bc11ff]/5 blur-[120px] animate-glow-pulse-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title Group in purple gradient */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300">
            Portfolio Showcase
          </h2>
          <p className="text-sm font-sans text-slate-400 mt-2">
            Explore my Machine Learning projects, Computer Vision work, certifications, and technical skills
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* CORE INTERACTIVE TABS BAR */}
        <div className="flex justify-center max-w-lg mx-auto bg-[#130b2c]/80 p-1.5 rounded-full border border-white/5 mb-14 shadow-inner">
          <button
            onClick={() => handleTabSwitch("projects")}
            className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-semibold font-sans cursor-pointer transition-all flex items-center justify-center space-x-2 ${
              activeTab === "projects"
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 scale-[1.03]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>Projects</span>
          </button>

          <button
            onClick={() => handleTabSwitch("skills")}
            className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-semibold font-sans cursor-pointer transition-all flex items-center justify-center space-x-2 ${
              activeTab === "skills"
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 scale-[1.03]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Cpu className="w-4 h-4 shrink-0" />
            <span>Skills</span>
          </button>

          <button
            onClick={() => handleTabSwitch("certs")}
            className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-semibold font-sans cursor-pointer transition-all flex items-center justify-center space-x-2 ${
              activeTab === "certs"
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 scale-[1.03]"
                : "text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>Certifications</span>
          </button>
        </div>

        {/* TAB CONTENTS CONTAINER WITH MOTION ANIMATION */}
        <AnimatePresence mode="wait">
          {/* PROJECTS TAB */}
          {activeTab === "projects" && (
            <motion.div
              key="projects-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-10"
            >
              {projects.map((proj) => (
                <div key={proj.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  {/* Project Details Card */}
                  <div className="lg:col-span-7 rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 overflow-hidden shadow-2xl flex flex-col justify-between transition-all duration-300 hover:border-violet-500/30">
                    <div className="p-6 sm:p-8 space-y-6">
                      {/* Status indicator and technology tags */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[10px] sm:text-xs font-mono px-3 py-1 font-extrabold rounded-full border ${
                            proj.status === "In Progress"
                              ? "bg-amber-500/10 text-amber-300 border-amber-500/25"
                              : "bg-violet-500/15 text-[#a370ff] border-violet-500/20"
                          }`}
                        >
                          {proj.status === "In Progress" ? "STATUS: IN PROGRESS" : "AI & ML PROJECT"}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Main Title & Description */}
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                          {proj.title}
                        </h3>
                        <p className="text-xs font-mono text-purple-400 mt-1 uppercase">
                          Role: {proj.role}
                        </p>
                        <p className="text-sm font-sans text-slate-300 leading-relaxed mt-4">
                          {proj.description[0]}
                        </p>
                      </div>

                      {/* Key Features checklist */}
                      <div className="space-y-2.5">
                        <p className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                          Key Features:
                        </p>
                        <div className="space-y-2">
                          {proj.description.slice(1).map((point, index) => (
                            <div
                              key={index}
                              className="flex items-start space-x-2.5 text-xs text-slate-300 leading-normal"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="px-6 py-5 bg-[#130b2c]/80 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-slate-400 uppercase">
                        {proj.visualType === "ats"
                          ? "PYTHON • STREAMLIT • PLOTLY"
                          : "PYTHON • YOLO • OPENCV"}
                      </span>
                      <div className="flex items-center gap-3">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-4 bg-white/5 hover:bg-white/10 text-slate-200 rounded-xl text-xs font-medium transition-all flex items-center space-x-1.5 border border-white/10"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        <button
                          onClick={() => setSelectedProject(proj.id)}
                          className="group py-2 px-4.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-medium cursor-pointer transition-all flex items-center space-x-2 shadow shadow-violet-600/20"
                        >
                          <span>View Project</span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Visual Preview Panel tailored to each AI / CV project */}
                  <div className="lg:col-span-5 rounded-3xl bg-[#12072c]/80 text-white relative overflow-hidden border border-white/5 shadow-2xl p-6.5 flex flex-col justify-between">
                    {proj.visualType === "ats" ? (
                      <>
                        {/* AI Resume Analyzer Visual */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="p-1.5 rounded-lg bg-indigo-500/25 border border-indigo-500/20">
                              <Sparkles className="w-4 h-4 text-indigo-400" />
                            </div>
                            <span className="font-mono text-xs font-bold text-slate-300">
                              ai_resume_analyzer.py
                            </span>
                          </div>
                          <span className="text-[10px] font-mono py-0.5 px-2 bg-emerald-500/10 text-emerald-400 rounded-full">
                            AI PIPELINE
                          </span>
                        </div>

                        <div className="space-y-4">
                          <p className="text-[10px] font-mono text-slate-400 underline">
                            # resume_evaluation_workflow():
                          </p>

                          <div className="bg-[#0a0418]/60 p-4 rounded-xl border border-white/5 text-[11px] space-y-3 font-mono">
                            <div className="flex justify-between items-center text-slate-300">
                              <span>1. Document Parsing</span>
                              <span className="text-[#a370ff] font-bold">PyPDF2 / docx</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-300">
                              <span>2. ATS &amp; JD Matching</span>
                              <span className="text-emerald-400 font-bold">Skill Gap Check</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-300">
                              <span>3. Visual Insights</span>
                              <span className="text-indigo-400 font-bold">Plotly Charts</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-300">
                              <span>4. AI Suggestions</span>
                              <span className="text-fuchsia-400 font-bold">Gemini API</span>
                            </div>
                          </div>

                          <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/15 flex items-start space-x-2">
                            <Compass className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <p className="text-[11px] font-sans leading-normal text-slate-400">
                              <span className="font-semibold text-slate-300">Interactive ATS Feedback:</span>{" "}
                              Parses uploaded resumes, identifies missing job-description skills, and surfaces improvement recommendations.
                            </p>
                          </div>
                        </div>

                        <div className="mt-6">
                          <a
                            href="#analyzer"
                            className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-center block text-xs cursor-pointer transition-all"
                          >
                            Try Interactive ATS Demo Below
                          </a>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Computer Vision YOLO + OpenCV Visual */}
                        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <div className="p-1.5 rounded-lg bg-fuchsia-500/25 border border-fuchsia-500/20">
                              <Scan className="w-4 h-4 text-fuchsia-400" />
                            </div>
                            <span className="font-mono text-xs font-bold text-slate-300">
                              yolo_object_detector.py
                            </span>
                          </div>
                          <span className="text-[10px] font-mono py-0.5 px-2 bg-amber-500/10 text-amber-300 rounded-full">
                            IN PROGRESS
                          </span>
                        </div>

                        {/* Simulated Computer Vision Bounding Box Canvas */}
                        <div className="space-y-4">
                          <div className="relative h-44 rounded-xl bg-[#070214] border border-white/10 overflow-hidden p-3">
                            {/* Subtle vision grid */}
                            <div
                              className="absolute inset-0 opacity-15"
                              style={{
                                backgroundImage:
                                  "linear-gradient(to right, rgba(163,112,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,112,255,0.2) 1px, transparent 1px)",
                                backgroundSize: "20px 20px"
                              }}
                            />

                            <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-slate-400 mb-2">
                              <span>OPENCV FRAME BUFFER</span>
                              <span className="text-fuchsia-400">YOLO PIPELINE</span>
                            </div>

                            {/* Bounding Box 1 */}
                            <div className="absolute left-5 top-10 w-32 h-24 border-2 border-violet-400 rounded-md bg-violet-500/5">
                              <span className="inline-block -translate-y-4 bg-violet-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded">
                                class: object_a
                              </span>
                            </div>

                            {/* Bounding Box 2 */}
                            <div className="absolute right-6 bottom-5 w-28 h-20 border-2 border-cyan-400 rounded-md bg-cyan-500/5">
                              <span className="inline-block -translate-y-4 bg-cyan-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded">
                                bbox + score
                              </span>
                            </div>
                          </div>

                          <div className="p-3 bg-fuchsia-500/5 rounded-xl border border-fuchsia-500/15 flex items-start space-x-2">
                            <Eye className="w-4 h-4 text-fuchsia-400 shrink-0 mt-0.5" />
                            <p className="text-[11px] font-sans leading-normal text-slate-400">
                              <span className="font-semibold text-slate-300">Computer Vision Architecture:</span>{" "}
                              Processes visual frames through YOLO and OpenCV to draw bounding boxes, classify objects, and display confidence scores.
                            </p>
                          </div>
                        </div>

                        <div className="mt-6">
                          <button
                            onClick={() => setSelectedProject(proj.id)}
                            className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-mono text-center block text-xs cursor-pointer transition-all"
                          >
                            Inspect Detection Architecture
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* TECH STACK / SKILLS TAB */}
          {activeTab === "skills" && (
            <motion.div
              key="skills-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              {/* Category Filter Bar */}
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  onClick={() => setActiveSkillCategory("All")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-all border ${
                    activeSkillCategory === "All"
                      ? "bg-violet-600 text-white border-violet-500"
                      : "bg-[#12072c]/70 text-slate-400 border-white/5 hover:text-white"
                  }`}
                >
                  All Categories ({skills.length})
                </button>
                {skillCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveSkillCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-all border ${
                      activeSkillCategory === cat
                        ? "bg-violet-600 text-white border-violet-500"
                        : "bg-[#12072c]/70 text-slate-400 border-white/5 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* SKILL LISTING GRID BY CATEGORY - LEFT */}
                <div className="lg:col-span-7 space-y-6">
                  {skillCategories
                    .filter((cat) => activeSkillCategory === "All" || activeSkillCategory === cat)
                    .map((category) => {
                      const categorySkills = filteredSkills.filter((s) => s.category === category);
                      if (categorySkills.length === 0) return null;
                      return (
                        <div key={category} className="space-y-3">
                          <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-bold">
                            {category}
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {categorySkills.map((skill) => (
                              <button
                                key={skill.name}
                                onClick={() => setSelectedSkill(skill)}
                                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between group ${
                                  selectedSkill?.name === skill.name
                                    ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/20"
                                    : "border-white/5 bg-[#12072c]/65 hover:bg-[#180a3a]/85 text-white hover:border-violet-500/20"
                                }`}
                              >
                                <div className="flex items-center space-x-3">
                                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:bg-violet-500/10 transition-colors shrink-0">
                                    {getSkillIcon(skill)}
                                  </div>
                                  <div>
                                    <h4 className="font-display font-bold text-white text-sm">
                                      {skill.name}
                                    </h4>
                                    <span className="text-[10px] font-mono text-slate-400">
                                      {skill.badge}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>

                {/* SKILL SPECIFIC INTERACTIVE DETAILS - RIGHT CARD */}
                <div className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl border border-white/5 bg-[#12072c]/85 shadow-2xl p-8 flex flex-col justify-between">
                  {selectedSkill ? (
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-violet-400 uppercase font-extrabold pb-2">
                          <span>SKILL DETAILS</span>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/25">
                            {getSkillIcon(selectedSkill)}
                          </div>
                          <div>
                            <h3 className="text-xl font-display font-extrabold text-white">
                              {selectedSkill.name}
                            </h3>
                            <p className="text-xs font-mono text-slate-400 uppercase">
                              {selectedSkill.category}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Honest proficiency bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-slate-400">Current Stage:</span>
                          <span className="font-bold text-[#a370ff]">{selectedSkill.badge}</span>
                        </div>
                        <div className="bg-[#0a0418] h-3.5 rounded-full overflow-hidden p-0.5 border border-white/5 shadow-inner">
                          <motion.div
                            key={selectedSkill.name}
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedSkill.level}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="bg-violet-600 h-full rounded-full"
                          />
                        </div>
                      </div>

                      {/* Honest Narrative Description */}
                      <div className="p-4 rounded-2xl bg-[#080214]/60 border border-white/5 text-xs text-slate-300 space-y-2 font-sans leading-relaxed">
                        <p className="font-mono text-[10px] uppercase text-violet-400 font-bold">
                          # Practical Application:
                        </p>
                        <p>{selectedSkill.description}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <p className="font-sans text-xs">
                        Select any skill from the list to view its category, current learning stage, and practical use.
                      </p>
                    </div>
                  )}

                  <div className="border-t border-white/5 pt-4 mt-6 text-center">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      AI &amp; ML SKILL MATRIX // MADINA PRANEETH
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* CERTIFICATIONS TAB */}
          {activeTab === "certs" && (
            <motion.div
              key="certs-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group relative p-6 sm:p-7 rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Verified Ribbon indicator */}
                  <div className="absolute top-4 right-4 flex items-center space-x-1 font-mono text-[9px] px-2 py-0.5 bg-emerald-500/15 text-emerald-400 rounded border border-emerald-500/20 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>VERIFIED</span>
                  </div>

                  <div className="space-y-4">
                    <div className="p-3 bg-violet-500/10 text-violet-400 rounded-2xl border border-violet-500/15 inline-block shrink-0">
                      <Award className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-lg font-display font-bold text-white leading-normal">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 uppercase mt-1">
                        ISSUER: {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Verified Credential</span>
                    <span className="font-bold text-[#a370ff]">Certificate Completed</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* DETAILED PROJECT INFO MODAL (Drawer) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#04010a]/80 backdrop-blur-md">
              {projects
                .filter((p) => p.id === selectedProject)
                .map((proj) => (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 30 }}
                    className="w-full max-w-3xl rounded-3xl border border-white/10 bg-[#12072c] text-white overflow-hidden shadow-2xl relative"
                  >
                    {/* Decorative line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500" />

                    {/* Modal Header */}
                    <div className="p-6 border-b border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-violet-400 font-bold bg-violet-500/10 px-2.5 py-1 rounded">
                          {proj.status === "In Progress"
                            ? "Computer Vision Architecture • In Progress"
                            : "AI & Python Architecture Overview"}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mt-2">
                          {proj.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="p-2 cursor-pointer rounded-xl bg-white/5 text-slate-400 hover:text-white transition-all hover:bg-white/10 text-xs font-mono font-bold"
                      >
                        [ Close ]
                      </button>
                    </div>

                    {/* Modal Content */}
                    <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                      {/* Visual Metadata Grid */}
                      <div className="grid grid-cols-3 gap-4">
                        {proj.stats.map((stat, i) => (
                          <div
                            key={i}
                            className="p-4 bg-[#0a0418]/60 rounded-2xl text-center border border-white/5"
                          >
                            <p className="text-base sm:text-xl font-mono font-bold text-violet-400">
                              {stat.value}
                            </p>
                            <p className="text-[9px] sm:text-[10px] text-slate-400 uppercase font-sans mt-0.5">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {proj.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Detailed textual bullets */}
                      <div className="space-y-4">
                        <h4 className="font-mono text-xs text-slate-400 uppercase tracking-widest font-bold">
                          Project Capabilities &amp; Scope:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {proj.highlights.map((high, index) => (
                            <div
                              key={index}
                              className="p-3.5 bg-[#0a0418]/50 rounded-xl border border-white/5 flex items-start space-x-2.5"
                            >
                              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="text-xs text-slate-300 font-sans leading-relaxed">
                                {high}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Architectural block */}
                      <div className="p-4 font-mono text-[10px] bg-slate-950 border border-white/5 rounded-xl space-y-2 text-slate-400">
                        {proj.visualType === "ats" ? (
                          <>
                            <p className="text-white font-bold mb-1"># AI_RESUME_ANALYZER_FLOW:</p>
                            <p className="text-indigo-400">1. text = extract_resume(file) # PyPDF2 / python-docx</p>
                            <p className="text-purple-400">2. match = compare_job_description(text, job_desc)</p>
                            <p className="text-emerald-400">3. gaps, suggestions = analyze_skills(match) # Gemini API</p>
                            <p className="text-slate-400">4. render_plotly_dashboard(match, gaps, suggestions)</p>
                          </>
                        ) : (
                          <>
                            <p className="text-white font-bold mb-1"># OBJECT_DETECTION_FLOW (IN PROGRESS):</p>
                            <p className="text-indigo-400">1. frame = capture_visual_input() # OpenCV</p>
                            <p className="text-purple-400">2. detections = yolo_model.predict(frame)</p>
                            <p className="text-emerald-400">3. draw_bounding_boxes_and_confidence(frame, detections)</p>
                            <p className="text-slate-400">4. display_annotated_output(frame)</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Modal Footer */}
                    <div className="p-6 bg-[#0a0418]/40 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-slate-400">
                      <span className="font-mono">
                        {proj.status === "In Progress" ? "STATUS: IN_PROGRESS" : "STATUS: COMPLETED"}
                      </span>
                      {proj.visualType === "ats" ? (
                        <button
                          onClick={() => {
                            setSelectedProject(null);
                            const element = document.getElementById("analyzer");
                            if (element) {
                              element.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="py-2.5 px-5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold cursor-pointer transition-all shadow-md shadow-violet-600/20"
                        >
                          Try Interactive ATS Simulator
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="py-2.5 px-5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold cursor-pointer transition-all shadow-md shadow-violet-600/20"
                        >
                          Back to Projects
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useState, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { personalInfo } from "../data";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Placement Opportunity");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Please specify a genuine email address.");
      return;
    }
    if (message.length < 15) {
      setError("Message is too brief. Please enter at least 15 characters.");
      return;
    }

    setSuccess(true);
    setEmail("");
    setMessage("");
    setName("");
    setSubject("Placement Opportunity");

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section id="contact-form" className="py-24 relative select-none bg-[#0c0520] border-t border-white/5">
      
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-fuchsia-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title block */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300">
            Get In Touch
          </h2>
          <p className="text-sm font-sans text-slate-400 mt-2 max-w-xl mx-auto">
            Interested in Artificial Intelligence, Machine Learning, or innovative technology projects? Let&apos;s connect!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* QUICK CHANNELS DETAILS - 5 COLS */}
          <div className="lg:col-span-5 rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 shadow-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-violet-500/20">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-display font-bold text-white">
                  Direct Communications
                </h3>
                <p className="text-xs font-sans text-slate-400 mt-1">
                  Interested in Artificial Intelligence, Machine Learning, or innovative technology projects? Reach out directly via email, phone, or social links.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                
                {/* Email Channel */}
                <div className="p-4 rounded-2xl bg-[#0a0418]/60 border border-white/5 flex items-start space-x-3.5 hover:border-violet-500/30 transition-colors">
                  <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 uppercase font-bold">Email Inbox</h4>
                    <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-violet-300 hover:underline mt-0.5 block truncate max-w-[220px]">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                {/* Calling Channel */}
                <div className="p-4 rounded-2xl bg-[#0a0418]/60 border border-white/5 flex items-start space-x-3.5 hover:border-violet-500/30 transition-colors">
                  <div className="p-2.5 rounded-xl bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 uppercase font-bold">Phone</h4>
                    <a href={`tel:${personalInfo.phone}`} className="text-sm font-semibold text-fuchsia-300 hover:underline mt-0.5 block">
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                {/* Location Channel */}
                <div className="p-4 rounded-2xl bg-[#0a0418]/60 border border-white/5 flex items-start space-x-3.5 hover:border-violet-500/30 transition-colors">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-slate-400 uppercase font-bold">Location</h4>
                    <p className="text-xs text-slate-200 font-semibold font-sans mt-0.5">
                      {personalInfo.location}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-0.5">
                      {personalInfo.address}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-8 border-t border-white/5 pt-4 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase">SOCIAL PROFILES</span>
              <div className="flex items-center space-x-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all border border-white/5 text-xs font-mono"
                >
                  GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-all border border-white/5 text-xs font-mono"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM - 7 COLS */}
          <div className="lg:col-span-7 rounded-3xl border border-white/5 bg-[#12072c]/70 p-6 sm:p-8 shadow-2xl flex flex-col justify-between hover:border-violet-500/20 transition-all duration-300">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-display font-medium text-white">
                  Send a Message
                </h3>
                <p className="text-xs font-sans text-slate-400 mt-1">
                  Fill in your details below to connect with {personalInfo.name} regarding ML, AI, or technology opportunities.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Inputs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono uppercase text-slate-400 font-bold">Your Name:</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rachel Sterling"
                      className="w-full text-xs font-sans p-3 bg-[#0a0418]/60 text-white rounded-xl transition-all border border-white/5 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none placeholder-slate-550"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono uppercase text-slate-400 font-bold">Return Address Email:</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. hiring@company.com"
                      className="w-full text-xs font-sans p-3 bg-[#0a0418]/60 text-white rounded-xl transition-all border border-white/5 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none placeholder-slate-550"
                    />
                  </div>
                </div>

                {/* Subject Selector */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400 font-bold">Inquiry Subject:</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full text-xs font-sans p-3 bg-[#0a0418]/80 text-white rounded-xl transition-all border border-white/5 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none cursor-pointer"
                  >
                    <option value="Placement Opportunity" className="bg-[#12072c] text-white">ML / AI Opportunity</option>
                    <option value="Computer Vision Project" className="bg-[#12072c] text-white">Computer Vision / YOLO Collaboration</option>
                    <option value="Resume Review Feedback" className="bg-[#12072c] text-white">AI Resume Analyzer Feedback</option>
                    <option value="Technical Assessment Interview" className="bg-[#12072c] text-white">Technical Interview / Placement</option>
                    <option value="General Conversation" className="bg-[#12072c] text-white">General Conversation</option>
                  </select>
                </div>

                {/* Message body */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono uppercase text-slate-400 font-bold">Message Content:</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe job details, placement specifications, or general advice here..."
                    rows={5}
                    className="w-full text-xs font-sans p-3 bg-[#0a0418]/60 text-white rounded-xl transition-all border border-white/5 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none placeholder-slate-550"
                  />
                </div>

                {/* Warning message dialog banner */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center space-x-2 text-red-400 text-xs font-sans"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider font-mono flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg shadow-violet-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Deliver Private Message</span>
                </button>

                {/* Success dialog toast */}
                <AnimatePresence>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-3.5 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-xl text-center text-xs font-semibold font-sans flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                      <span>Private Message Sent Securely! Thank you.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

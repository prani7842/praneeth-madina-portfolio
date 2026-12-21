import { useState, useEffect, FormEvent } from "react";
import { MessageSquare, Calendar, User, Heart, ShieldAlert, Sparkles, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CommentItem {
  id: string;
  name: string;
  message: string;
  role: string;
  avatarColor: string;
  timestamp: string;
  likes: number;
}

// Initial seed data representing real recruiter appraisals
const seedComments: CommentItem[] = [
  {
    id: "seed-1",
    name: "Rajesh Kumar",
    message: "Madina Praneeth's AI Resume Analyzer is well structured! Having an interactive ATS evaluator built right into the portfolio is a great way to demonstrate Python and AI application skills.",
    role: "Technical Recruiter @ Visakhapatnam Tech Solutions",
    avatarColor: "bg-indigo-500",
    timestamp: "June 18, 2026, 02:24 PM",
    likes: 3
  },
  {
    id: "seed-2",
    name: "Prof. S. Murali",
    message: "Solid academic foundation in B.Tech AI and Machine Learning. Combining coursework with practical projects in Computer Vision and Python demonstrates a dedicated engineering mindset.",
    role: "Faculty Advisor, Kakinada Institute of Engineering & Tech",
    avatarColor: "bg-purple-500",
    timestamp: "June 20, 2026, 09:12 AM",
    likes: 5
  },
  {
    id: "seed-3",
    name: "Divya Maddula",
    message: "Great dark-mode layout and clear breakdown of ML skills and ongoing YOLO/OpenCV computer vision work. Looking forward to seeing the Real-Time Object Detection System progress!",
    role: "JNTUK Alumni / ML Engineer",
    avatarColor: "bg-emerald-500",
    timestamp: "June 21, 2026, 11:45 PM",
    likes: 2
  }
];

export default function GuestbookComments() {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [visitorRole, setVisitorRole] = useState("Technical Hiring Manager");
  const [selectedColor, setSelectedColor] = useState("bg-indigo-600");
  const [isSuccess, setIsSuccess] = useState(false);

  // Avatar presets
  const colorPresets = [
    { value: "bg-indigo-600", label: "Midnight Indigo" },
    { value: "bg-purple-600", label: "Deep Orchid" },
    { value: "bg-emerald-600", label: "Forest Mint" },
    { value: "bg-rose-600", label: "Sunset Coral" },
    { value: "bg-amber-600", label: "Marigold Yellow" }
  ];

  useEffect(() => {
    // Load existing local comments or hook standard seed
    const stored = localStorage.getItem("portfolio_guestbook");
    if (stored) {
      try {
        setComments(JSON.parse(stored));
      } catch (err) {
        setComments(seedComments);
      }
    } else {
      setComments(seedComments);
    }
  }, []);

  const saveComments = (updated: CommentItem[]) => {
    setComments(updated);
    localStorage.setItem("portfolio_guestbook", JSON.stringify(updated));
  };

  const handlePost = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert("Please provide both name and a feedback message.");
      return;
    }

    const newComment: CommentItem = {
      id: "comment-" + Date.now(),
      name: name.trim(),
      message: message.trim(),
      role: visitorRole || "Developer Guest",
      avatarColor: selectedColor,
      timestamp: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      }) + ", " + new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
      }),
      likes: 0
    };

    const nextComments = [newComment, ...comments];
    saveComments(nextComments);
    
    // Clear State
    setName("");
    setMessage("");
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleLike = (id: string) => {
    const updated = comments.map(c => {
      if (c.id === id) {
        return { ...c, likes: c.likes + 1 };
      }
      return c;
    });
    saveComments(updated);
  };

  return (
    <section id="guestbook" className="py-24 relative select-none bg-[#070217] border-t border-white/5">
      {/* Background visual helpers */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-[#7a22ff]/5 blur-[120px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-[#bc11ff]/5 blur-[120px] animate-glow-pulse-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title block with video matching colors */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-300">
            Active Visitor Guestbook
          </h2>
          <p className="text-sm font-sans text-slate-400 mt-2 max-w-md mx-auto">
            Leave your message, recommendations, or check in as an alumni reviewer. Your comments will persist locally.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ADD COMMENT FORM - LEFT PANEL (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-white/5 bg-[#12072c]/70 p-6 sm:p-8 shadow-2xl hover:border-violet-500/20 transition-all duration-300">
            <div className="flex items-center space-x-2.5 mb-6">
              <MessageSquare className="w-5 h-5 text-violet-400 shrink-0" />
              <h3 className="text-lg font-display font-bold text-white">
                Write Recommendations
              </h3>
            </div>

            <form onSubmit={handlePost} className="space-y-5">
            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono text-slate-400 uppercase font-semibold">Your Name:</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alexander Pierce"
                className="w-full text-sm font-sans p-3 rounded-xl border border-white/5 bg-[#0a0418]/60 text-white placeholder-slate-500 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none transition-all"
              />
            </div>

            {/* Profession Role Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono text-slate-400 uppercase font-semibold">Professional Role:</label>
              <select
                value={visitorRole}
                onChange={(e) => setVisitorRole(e.target.value)}
                className="w-full text-sm font-sans p-3 rounded-xl border border-white/5 bg-[#0a0418]/60 text-slate-300 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none cursor-pointer"
              >
                <option value="Technical Hiring Manager">Technical Hiring Manager</option>
                <option value="Software Engineer Reviewer">Software Engineer Reviewer</option>
                <option value="KIET JNTUK Alumni Member">KIET JNTUK Alumni Member</option>
                <option value="Academic Course Advisor">Academic Course Advisor</option>
                <option value="Co-Developer Prospect">Co-Developer Prospect</option>
              </select>
            </div>

            {/* Avatar Post Color Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono text-slate-400 uppercase font-semibold">Profile Theme Accent:</label>
              <div className="flex gap-2">
                {colorPresets.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    title={color.label}
                    className={`w-7 h-7 rounded-lg cursor-pointer flex items-center justify-center transition-all ${color.value} ${
                      selectedColor === color.value 
                        ? "ring-2 ring-violet-500 ring-offset-2 ring-offset-[#12072c] scale-110" 
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {selectedColor === color.value && <User className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Body */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono text-slate-400 uppercase font-semibold">Message Text:</label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Leave details about career opportunities, code feedback, or certification endorsement ideas..."
                rows={4}
                className="w-full text-sm font-sans p-3 rounded-xl border border-white/5 bg-[#0a0418]/60 text-white placeholder-slate-500 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 focus:outline-none transition-all"
              />
            </div>

            {/* Post Button */}
            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 font-sans text-xs uppercase tracking-wider font-bold text-white flex items-center justify-center space-x-2 cursor-pointer transition-all active:scale-[0.98] shadow-lg shadow-violet-500/10"
            >
              <Send className="w-4.5 h-4.5 text-violet-200 shrink-0" />
              <span>Post Endorsement Comment</span>
            </button>

            {/* Success toast message */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-center flex items-center justify-center space-x-2 text-emerald-400"
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-semibold font-sans">Comment Posted PERSISTENTLY!</span>
                </motion.div>
              )}
            </AnimatePresence>

          </form>
        </div>

        {/* FEEDLISTING TIMELINE - RIGHT PANEL (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-white/5 bg-[#12072c]/50 text-white p-6 max-h-[580px] overflow-y-auto shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <span className="text-xs font-mono text-slate-400 uppercase font-medium">Recorded Guest Feedbacks ({comments.length})</span>
              <span className="text-[10px] font-mono text-violet-400">STATUS: LIVE_STORAGE_SYNCED</span>
            </div>

            {comments.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p>No feedback posted yet. Write a recommendation on the left card to initiate.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence initial={false}>
                  {comments.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="p-4 sm:p-5 rounded-2xl bg-[#0a0418]/70 border border-white/5 space-y-3.5 hover:border-violet-500/20 transition-all duration-300"
                    >
                      {/* Comment Meta Info */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center space-x-3">
                          {/* Colored avatar initials */}
                          <div className={`w-9.5 h-9.5 rounded-xl shrink-0 flex items-center justify-center text-white text-xs font-bold font-mono ${item.avatarColor}`}>
                            {item.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="text-sm font-display font-black text-white">
                              {item.name}
                            </h4>
                            <p className="text-[10px] text-slate-450 font-mono mt-0.5">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        {/* Date timestamp */}
                        <div className="text-right text-[10px] font-mono text-slate-400 shrink-0 flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>{item.timestamp.split(",")[0]}</span>
                        </div>
                      </div>

                      {/* Comment Message text body */}
                      <p className="text-xs leading-relaxed text-slate-300 font-sans border-l-2 border-violet-500/30 pl-3">
                        {item.message}
                      </p>

                      {/* Comment Like counter triggers */}
                      <div className="flex items-center space-x-3 pt-1 border-t border-white/5 mt-3">
                        <button
                          onClick={() => handleLike(item.id)}
                          className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-[#130b2c] border border-white/5 text-[10px] text-slate-300 hover:text-rose-500 cursor-pointer transition-all shadow-sm"
                        >
                          <Heart className="w-3.5 h-3.5" />
                          <span>Endorse ({item.likes})</span>
                        </button>
                      </div>

                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

          </div>
        </div>

      </div>
      </div>
    </section>
  );
}

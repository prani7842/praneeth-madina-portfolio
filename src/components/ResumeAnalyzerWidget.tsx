import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { 
  FileText, Upload, CheckCircle, AlertTriangle, Play, HelpCircle, 
  Terminal, Search, Award, RefreshCw, BarChart3, AlertCircle 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface EvaluationResult {
  score: number;
  grade: "Exemplary" | "Good" | "Needs Optimization" | "Critical";
  matchedKeywords: string[];
  missingKeywords: string[];
  formattingScore: number;
  warnings: string[];
  recommendations: string[];
}

export default function ResumeAnalyzerWidget() {
  const [activeTab, setActiveTab] = useState<"presets" | "custom">("presets");
  
  // Custom File / Text inputs
  const [pastedText, setPastedText] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Selections
  const [selectedPreset, setSelectedPreset] = useState("praneeth");
  const [targetJob, setTargetJob] = useState("ml-engineer");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<EvaluationResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Resume presets content
  const presets = {
    praneeth: `MADINA PRANEETH - Aspiring Machine Learning Engineer
Objective: Final-year B.Tech AI and Machine Learning student passionate about Python, ML algorithms, and computer vision.
Education: B.Tech – Artificial Intelligence and Machine Learning, Kakinada Institute of Engineering & Technology (74% JNTUK).
Skills: Python, SQL, Machine Learning Fundamentals, Supervised Learning, Unsupervised Learning, Computer Vision, YOLO, OpenCV, NumPy, Pandas, Streamlit, Plotly.
Projects: AI Resume Analyzer (Python, Streamlit, Plotly, PyPDF2, python-docx); Real-Time Object Detection System (Python, YOLO, OpenCV - In Progress).
Experience: Python Full Stack Developer Intern at EduSkills Foundation.
Certificates: Foundations of Modern Machine Learning, Tech Saksham, Python Full Stack Developer.`,
    
    juniorDev: `John Doe - Junior Candidate
No experience. Knowledge of programming, python basics.
Skills: MS Word, PowerPoint.
Intermediate from local high school, SSC completed. Needs more coding training.`,
    
    unformattedWeb: `Alice Peterson | DATA INTERN
Skills: Basic spreadsheet work and notes. No certificates yet.
I like technology but need a tool to tell me which ML skills to learn.`
  };

  // Job Description targets
  const jobs = {
    "ml-engineer": {
      title: "ML Engineer (Entry)",
      keywords: ["Python", "SQL", "Machine Learning", "Supervised Learning", "NumPy", "Pandas", "Computer Vision", "YOLO", "OpenCV", "Streamlit"],
      description: "Looking for foundational Python and SQL skills, machine learning workflows, data preprocessing with NumPy/Pandas, and hands-on AI or computer vision projects."
    },
    "cv-intern": {
      title: "Computer Vision Intern",
      keywords: ["Python", "Computer Vision", "Object Detection", "YOLO", "OpenCV", "NumPy", "Model Evaluation", "Git"],
      description: "Seeking familiarity with image processing, OpenCV pipelines, object detection with YOLO, and Python scripting."
    },
    "data-python": {
      title: "Python & Data Analyst",
      keywords: ["Python", "SQL", "Pandas", "NumPy", "Data Analysis", "Data Preprocessing", "Plotly", "GitHub"],
      description: "Focuses on Python data analysis, SQL querying, structured preprocessing, and visual reporting."
    }
  };

  // Drag and drop events
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      readTextFile(file);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      readTextFile(file);
    }
  };

  const readTextFile = (file: File) => {
    if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPastedText(e.target.result as string);
          setUploadedFileName(file.name);
          setActiveTab("custom");
        }
      };
      reader.readAsText(file);
    } else {
      alert("Please upload a .txt or .md plain text file for structural analysis.");
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const runAnalysis = () => {
    setIsAnalyzing(true);
    setResults(null);

    // Get input text based on tab
    const sourceText = activeTab === "presets" ? presets[selectedPreset as keyof typeof presets] : pastedText;
    const targetJobData = jobs[targetJob as keyof typeof jobs];

    setTimeout(() => {
      if (!sourceText.trim()) {
        setIsAnalyzing(false);
        alert("Please write or select resume details first.");
        return;
      }

      // Exact heuristic engine scoring matching Praneeth's Streamlit logical architecture
      const cleanInput = sourceText.toLowerCase();
      const matched: string[] = [];
      const missing: string[] = [];

      targetJobData.keywords.forEach(kw => {
        if (cleanInput.includes(kw.toLowerCase())) {
          matched.push(kw);
        } else {
          missing.push(kw);
        }
      });

      // Formatting validation checks:
      const errorsList: string[] = [];
      let formatScore = 100;

      if (!cleanInput.includes("objective") && !cleanInput.includes("seeking")) {
        errorsList.push("Career objective or summary block is completely missing.");
        formatScore -= 15;
      }
      if (!cleanInput.includes("projects") && !cleanInput.includes("project:")) {
        errorsList.push("No explicit active project sections detected.");
        formatScore -= 20;
      }
      if (!cleanInput.includes("education") && !cleanInput.includes("b.tech") && !cleanInput.includes("ssc")) {
        errorsList.push("Academic milestones or degrees list are omitted.");
        formatScore -= 20;
      }
      if (sourceText.length < 150) {
        errorsList.push("Short resume body detects restricted keyword density.");
        formatScore -= 15;
      }

      // Dynamic calculation based on matched keywords and formatting checks
      const keywordRatio = matched.length / targetJobData.keywords.length;
      const finalScore = Math.round((keywordRatio * 70) + (formatScore * 0.3));

      let grade: "Exemplary" | "Good" | "Needs Optimization" | "Critical" = "Needs Optimization";
      if (finalScore >= 90) grade = "Exemplary";
      else if (finalScore >= 75) grade = "Good";
      else if (finalScore >= 50) grade = "Needs Optimization";
      else grade = "Critical";

      // Tailored recommendation lists
      const recommendations: string[] = [];
      if (missing.length > 0) {
        recommendations.push(`Up-skill or highlight target keywords on the resume: ${missing.slice(0, 3).join(", ")}.`);
      }
      if (formatScore < 90) {
        recommendations.push("Ensure standard headers like 'PROJECTS' and 'EDUCATION' are clearly structured.");
      }
      if (selectedPreset === "praneeth") {
        recommendations.push("Strong alignment with Python, Machine Learning, and Computer Vision entry-level roles.");
      } else {
        recommendations.push("Follow structured ML project framing to highlight tools, workflow, and outcomes.");
      }

      setResults({
        score: finalScore,
        grade,
        matchedKeywords: matched,
        missingKeywords: missing,
        formattingScore: formatScore,
        warnings: errorsList,
        recommendations
      });
      setIsAnalyzing(false);
    }, 1500); // simulated processing spin
  };

  return (
    <div id="analyzer" className="relative p-6 sm:p-10 rounded-3xl border border-white/5 bg-[#12072c]/70 hover:bg-[#180a3a]/80 shadow-2xl overflow-hidden backdrop-blur hover:border-violet-500/20 transition-all duration-300">
      {/* Background radial effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-10">
        
        {/* INPUT COLUMN */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-violet-500/15 text-violet-400 font-bold border border-violet-500/20">
                STREAMLIT + PLOTLY SIMULATOR
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Interactive Resume ATS Scoring Engine
            </h3>
            <p className="text-sm font-sans text-slate-400 mt-2">
              See how modern ATS filters view details. Upload a text resume or test with our pre-populated presets.
            </p>
          </div>

          {/* TABS SELECTOR */}
          <div className="flex bg-[#0a0418]/60 p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setActiveTab("presets")}
              className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-sans cursor-pointer transition-all ${
                activeTab === "presets"
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Analyze Presets
            </button>
            <button
              onClick={() => setActiveTab("custom")}
              className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-medium font-sans cursor-pointer transition-all ${
                activeTab === "custom"
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Upload / Paste Custom
            </button>
          </div>

          {activeTab === "presets" ? (
            <div className="space-y-4">
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                Select Candidate Resume Profile:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedPreset("praneeth")}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    selectedPreset === "praneeth"
                      ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500"
                      : "border-white/5 bg-[#0a0418]/50 hover:bg-[#12072c] text-white"
                  }`}
                >
                  <p className="font-semibold text-xs sm:text-sm text-violet-400 font-display">
                    🌟 Madina Praneeth
                  </p>
                  <p className="text-[11px] text-slate-400 font-sans mt-1 max-w-[150px] truncate">
                    B.Tech AI &amp; ML
                  </p>
                </button>

                <button
                  onClick={() => setSelectedPreset("juniorDev")}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    selectedPreset === "juniorDev"
                      ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500"
                      : "border-white/5 bg-[#0a0418]/50 hover:bg-[#12072c] text-white"
                  }`}
                >
                  <p className="font-semibold text-xs sm:text-sm text-slate-200 font-display">
                    Candidate John Doe
                  </p>
                  <p className="text-[11px] text-slate-400 font-sans mt-1 max-w-[150px] truncate">
                    Basic Python Student
                  </p>
                </button>

                <button
                  onClick={() => setSelectedPreset("unformattedWeb")}
                  className={`p-4 rounded-xl text-left border cursor-pointer transition-all ${
                    selectedPreset === "unformattedWeb"
                      ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500"
                      : "border-white/5 bg-[#0a0418]/50 hover:bg-[#12072c] text-white"
                  }`}
                >
                  <p className="font-semibold text-xs sm:text-sm text-slate-200 font-display">
                    Candidate Alice
                  </p>
                  <p className="text-[11px] text-slate-400 font-sans mt-1 max-w-[150px] truncate">
                    Unstructured Resume
                  </p>
                </button>
              </div>

              {/* Read Only Preset Block */}
              <div className="p-4 rounded-xl bg-[#0a0418]/70 font-mono text-[11px] text-slate-355 border border-white/5 leading-relaxed max-h-40 overflow-y-auto">
                <span className="text-violet-400 block mb-1 font-sans text-xs font-semibold">PRESET SPECIFICATIONS:</span>
                {presets[selectedPreset as keyof typeof presets]}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                Pasted Resume Text / Drag Plain File:
              </label>
              
              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={uploadedFileName ? undefined : triggerUploadClick}
                className={`p-6 border-2 border-dashed rounded-xl transition-all flex flex-col items-center justify-center text-center ${
                  isDragging 
                    ? "border-violet-500 bg-violet-500/10 scale-95" 
                    : uploadedFileName
                      ? "border-emerald-500 bg-emerald-500/5"
                      : "border-white/10 hover:border-violet-500/40 hover:bg-violet-500/5 cursor-pointer"
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept=".txt,.md"
                />
                
                {uploadedFileName ? (
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-emerald-400">
                        {uploadedFileName} Uploaded SUCCESSFULLY
                      </p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFileName(null);
                          setPastedText("");
                        }}
                        className="text-[10px] text-red-400 hover:underline mt-1 font-mono cursor-pointer block"
                      >
                        [ Clear Uploaded Resume ]
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-violet-400 mb-2 animate-bounce" />
                    <p className="text-xs font-sans text-slate-300">
                      Drag & Drop <span className="font-semibold text-violet-400">Plain Resume file</span> (.txt) or click to browse
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Supports standard ASCII or UTF-8 formatting limits.
                    </p>
                  </>
                )}
              </div>

              <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Or paste standard plain text details in this space to test parsing levels..."
                rows={4}
                className="w-full text-xs font-sans p-3 bg-[#0a0418]/60 text-white rounded-xl transition-all border border-white/5 hover:border-white/10 focus:border-violet-500/50 focus:outline-none"
              />
            </div>
          )}

          {/* JOB DESIGNATION TARGETS */}
          <div className="space-y-3">
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
              Select Specific Match Hiring Target:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#0a0418]/60 p-1.5 rounded-xl border border-white/5">
              {Object.entries(jobs).map(([id, j]) => (
                <button
                  key={id}
                  onClick={() => setTargetJob(id)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium text-center font-sans cursor-pointer transition-all ${
                    targetJob === id
                      ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md font-bold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {j.title}
                </button>
              ))}
            </div>
            <div className="p-3 bg-[#0a0418]/45 rounded-xl border border-white/5">
              <p className="text-[11px] font-sans text-slate-300">
                <span className="font-semibold text-violet-400">Target Keywords looked for: </span>
                {jobs[targetJob as keyof typeof jobs].keywords.join(", ")}
              </p>
            </div>
          </div>

          {/* EXECUTE BUTTON */}
          <button
            onClick={runAnalysis}
            disabled={isAnalyzing}
            className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm rounded-xl cursor-pointer transition-all shadow-lg shadow-violet-500/20 active:scale-[0.98] disabled:opacity-55 flex items-center justify-center space-x-2 font-display uppercase tracking-wider"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running ATS Heuristics...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-1 text-emerald-300 fill-emerald-300" />
                <span>Evaluate ATS Indexing Score</span>
              </>
            )}
          </button>
        </div>

        {/* RESULTS COLUMN - DIGITAL TERMINAL */}
        <div className="flex-1 rounded-2xl bg-[#0a0418]/60 border border-white/5 p-6 flex flex-col justify-between min-h-[440px] relative">
          
          <div className="absolute top-4 right-4 text-[10px] font-mono text-violet-400 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>HEURISTIC LIVE API</span>
          </div>

          <AnimatePresence mode="wait">
            {!results && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-6"
              >
                <div className="p-4 rounded-full bg-violet-500/10 mb-4 animate-pulse">
                  <Terminal className="w-10 h-10 text-violet-400" />
                </div>
                <h4 className="font-display font-medium text-white mb-2">
                  Waiting for Evaluation Match
                </h4>
                <p className="text-xs font-sans text-slate-400 max-w-sm">
                  Select candidate profile, target recruitment role, and run the indexer to view skill gaps and visual analytics.
                </p>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-6"
              >
                <div className="relative mb-6">
                  {/* Outer circle spin */}
                  <div className="w-20 h-20 rounded-full border-2 border-violet-500/10 border-t-violet-500 animate-spin" />
                  {/* Inner icon blink */}
                  <div className="absolute inset-0 flex items-center justify-center text-violet-400 animate-pulse">
                    <Search className="w-6 h-6" />
                  </div>
                </div>
                <h4 className="font-display text-white font-medium">
                  Evaluating ATS Skill Alignment...
                </h4>
                <p className="text-xs font-mono text-violet-400 mt-2">
                  comparing_resume_keywords(target_role)
                </p>
              </motion.div>
            )}

            {results && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col justify-between space-y-6"
              >
                {/* Score Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div>
                    <h4 className="font-display font-semibold text-lg text-white">
                      ATS Parsing Report
                    </h4>
                    <p className="text-[11px] font-mono text-violet-400">
                      INDEX_ID: PM_RE_MATCH025
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2.5 py-1 rounded text-[11px] font-bold font-mono ${
                      results.grade === "Exemplary" 
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : results.grade === "Good"
                          ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                          : results.grade === "Needs Optimization"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}>
                      {results.grade.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Score Wheel / Chart */}
                <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#0a0418]/60 p-4 rounded-xl border border-white/5">
                  <div className="relative flex items-center justify-center p-2">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        className="stroke-white/5 fill-none"
                        strokeWidth="8"
                      />
                      <motion.circle
                        initial={{ strokeDashoffset: 251 }}
                        animate={{ strokeDashoffset: 251 - (251 * results.score) / 100 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        cx="48"
                        cy="48"
                        r="40"
                        className="stroke-violet-500 fill-none transition-all"
                        strokeWidth="8"
                        strokeDasharray="251"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xl font-mono font-bold text-slate-800 dark:text-white">
                      {results.score}%
                    </span>
                  </div>

                  <div className="flex-1 space-y-2.5">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Keyword Coverage Match</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="w-full bg-[#0a0418]/60 h-2 rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(results.matchedKeywords.length / jobs[targetJob as keyof typeof jobs].keywords.length) * 100}%` }}
                            transition={{ duration: 1 }}
                            className="bg-violet-500 h-full rounded-full"
                          />
                        </div>
                        <span className="text-xs font-mono text-slate-300">
                          {results.matchedKeywords.length}/{jobs[targetJob as keyof typeof jobs].keywords.length}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">ATS Formatting Index</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="w-full bg-[#0a0418]/60 h-2 rounded-full overflow-hidden border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${results.formattingScore}%` }}
                            transition={{ duration: 1 }}
                            className="bg-fuchsia-500 h-full rounded-full"
                          />
                        </div>
                        <span className="text-xs font-mono text-slate-300">
                          {results.formattingScore}/100
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Keyword Tag clouds */}
                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-slate-450">Keyword Diagnostic Tags:</p>
                  
                  {/* Matched keywords */}
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                    {results.matchedKeywords.map(kw => (
                      <span key={kw} className="text-[10px] font-sans px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                        ✓ {kw}
                      </span>
                    ))}
                    {results.missingKeywords.map(kw => (
                      <span key={kw} className="text-[10px] font-sans px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/20">
                        ⚠ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-2.5 text-xs text-slate-300 border-t border-white/5 pt-4">
                  <div className="flex items-center space-x-1.5 text-violet-400 font-mono text-[11px] font-semibold">
                    <Award className="w-4 h-4" />
                    <span>ENGINE RECOMMENDATIONS</span>
                  </div>
                  <ul className="space-y-1.5 list-disc pl-4 font-sans text-[11px] leading-relaxed">
                    {results.recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                  {results.warnings.length > 0 && (
                    <div className="p-2.5 bg-amber-500/10 dark:bg-red-500/5 rounded-lg border border-amber-500/25 flex items-start space-x-2 mt-2">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                      <p className="text-[10px] text-amber-700 dark:text-amber-400 font-sans leading-relaxed">
                        <span className="font-semibold">Formatting Blocker Found:</span> {results.warnings[0]}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

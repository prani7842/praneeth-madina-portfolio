export interface PersonalInfo {
  name: string;
  role: string;
  headline: string;
  subtitle: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
  address: string;
  pin: string;
  educationLabel: string;
  interests: string[];
  objective: string;
}

export interface Education {
  degree: string;
  institution: string;
  timeline: string;
  performance: string;
  university?: string;
  id: string;
}

export type SkillCategory =
  | "Programming Languages"
  | "Machine Learning"
  | "AI and Computer Vision"
  | "Data Handling"
  | "Tools and Technologies";

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number; // Honest foundational/working level (0 to 100)
  badge: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  status: "Completed" | "In Progress";
  technologies: string[];
  summary: string;
  description: string[];
  role: string;
  highlights: string[];
  stats: { label: string; value: string }[];
  githubUrl?: string;
  visualType: "ats" | "cv";
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  type: string;
  description: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  id: string;
  verifyUrl?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Madina Praneeth",
  role: "Aspiring Machine Learning Engineer",
  headline: "Building Intelligent Solutions with Python, Machine Learning and Artificial Intelligence.",
  subtitle: "I am a final-year B.Tech Artificial Intelligence and Machine Learning student passionate about developing intelligent applications and solving real-world problems using machine learning, computer vision, and data-driven technologies.",
  email: "madinapraneeth05@gmail.com",
  phone: "+91 7842357932",
  github: "https://github.com/prani7842",
  linkedin: "https://www.linkedin.com/in/praneeth-madina-067218293/",
  location: "Andhra Pradesh, India",
  address: "Dr no: 2-24, Srirampuram(V), Kanchili(M), Srikakulam(D), AP",
  pin: "532290",
  educationLabel: "B.Tech – Artificial Intelligence and Machine Learning",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Data Science",
    "Python Development"
  ],
  objective:
    "I am a final-year B.Tech student specializing in Artificial Intelligence and Machine Learning. I am passionate about Python programming, machine learning algorithms, artificial intelligence, and computer vision. I enjoy exploring new technologies and developing practical projects that solve real-world problems. My goal is to become a Machine Learning Engineer and contribute to innovative AI-powered applications."
};

export const educationHistory: Education[] = [
  {
    id: "edu-1",
    degree: "B.Tech – Artificial Intelligence and Machine Learning",
    institution: "Kakinada Institute of Engineering & Technology, Kakinada",
    timeline: "2023 - Present",
    performance: "Aggregate (74%)",
    university: "JNTUK University"
  },
  {
    id: "edu-2",
    degree: "Intermediate Education (MPC)",
    institution: "Sri Chaitanya Junior College, Visakhapatnam",
    timeline: "March 2022 Completed",
    performance: "Aggregate (81%)"
  },
  {
    id: "edu-3",
    degree: "Secondary School Certificate (SSC)",
    institution: "J.M.J English Medium High School, Kanchili",
    timeline: "March 2020 Completed",
    performance: "Aggregate (62%)"
  }
];

export const skillCategories: SkillCategory[] = [
  "Programming Languages",
  "Machine Learning",
  "AI and Computer Vision",
  "Data Handling",
  "Tools and Technologies"
];

export const skills: Skill[] = [
  // Programming Languages
  {
    name: "Python",
    category: "Programming Languages",
    level: 70,
    badge: "Working Knowledge",
    description: "Primary language for building machine learning workflows, computer vision scripts with OpenCV/YOLO, and the AI Resume Analyzer application."
  },
  {
    name: "SQL",
    category: "Programming Languages",
    level: 55,
    badge: "Foundational",
    description: "Writing structured queries for data retrieval, filtering, aggregations, and organizing relational datasets for analysis."
  },

  // Machine Learning
  {
    name: "Machine Learning Fundamentals",
    category: "Machine Learning",
    level: 60,
    badge: "Foundational",
    description: "Understanding core ML concepts, feature workflows, train-test splits, and applying algorithms to structured problems."
  },
  {
    name: "Supervised Learning",
    category: "Machine Learning",
    level: 55,
    badge: "Foundational",
    description: "Studying regression and classification workflows for labeled datasets and predictive modeling tasks."
  },
  {
    name: "Unsupervised Learning",
    category: "Machine Learning",
    level: 50,
    badge: "Learning & Practice",
    description: "Exploring clustering and pattern discovery techniques to uncover structure in unlabeled data."
  },
  {
    name: "Model Training",
    category: "Machine Learning",
    level: 55,
    badge: "Foundational",
    description: "Preparing input features, fitting baseline models, and iterating on parameters during experimentation."
  },
  {
    name: "Model Evaluation",
    category: "Machine Learning",
    level: 55,
    badge: "Foundational",
    description: "Assessing model behavior using evaluation metrics, validation splits, and error inspection."
  },

  // AI and Computer Vision
  {
    name: "Artificial Intelligence Fundamentals",
    category: "AI and Computer Vision",
    level: 60,
    badge: "Foundational",
    description: "Core AI principles learned through B.Tech coursework and applied in practical resume analysis and vision projects."
  },
  {
    name: "Computer Vision",
    category: "AI and Computer Vision",
    level: 55,
    badge: "Active Practice",
    description: "Processing image and video frames to extract visual patterns and support automated object recognition."
  },
  {
    name: "Object Detection",
    category: "AI and Computer Vision",
    level: 50,
    badge: "In Progress",
    description: "Implementing multi-object localization with bounding boxes and confidence score visualization."
  },
  {
    name: "YOLO",
    category: "AI and Computer Vision",
    level: 50,
    badge: "In Progress",
    description: "Applying YOLO object detection pipelines in Python for recognizing and classifying objects in visual inputs."
  },
  {
    name: "OpenCV",
    category: "AI and Computer Vision",
    level: 55,
    badge: "Active Practice",
    description: "Using OpenCV for image handling, frame reading, bounding box overlays, and confidence score rendering."
  },

  // Data Handling
  {
    name: "NumPy",
    category: "Data Handling",
    level: 60,
    badge: "Foundational",
    description: "Working with multi-dimensional arrays and numerical operations supporting data processing pipelines."
  },
  {
    name: "Pandas",
    category: "Data Handling",
    level: 60,
    badge: "Foundational",
    description: "Loading, inspecting, cleaning, and structuring tabular data for exploratory analysis and ML preparation."
  },
  {
    name: "Data Preprocessing",
    category: "Data Handling",
    level: 55,
    badge: "Foundational",
    description: "Handling missing values, formatting text and tabular inputs, and preparing clean data for downstream tasks."
  },
  {
    name: "Data Analysis",
    category: "Data Handling",
    level: 60,
    badge: "Working Knowledge",
    description: "Exploring distributions, keyword frequencies, and visual trends using Python and Plotly."
  },

  // Tools and Technologies
  {
    name: "Google AI Studio",
    category: "Tools and Technologies",
    level: 60,
    badge: "Working Knowledge",
    description: "Exploring Gemini API capabilities and prototyping AI-assisted workflows for resume evaluation."
  },
  {
    name: "VS Code",
    category: "Tools and Technologies",
    level: 75,
    badge: "Daily Workflow",
    description: "Primary code editor for Python scripting, debugging, and organizing project repositories."
  },
  {
    name: "Git",
    category: "Tools and Technologies",
    level: 60,
    badge: "Working Knowledge",
    description: "Version control tracking for code changes, branches, and structured project history."
  },
  {
    name: "GitHub",
    category: "Tools and Technologies",
    level: 60,
    badge: "Working Knowledge",
    description: "Hosting repositories, documenting project structure, and collaborating on codebase updates."
  }
];

export const projects: Project[] = [
  {
    id: "project-1",
    title: "AI Resume Analyzer",
    status: "Completed",
    technologies: ["Python", "Streamlit", "Plotly", "PyPDF2", "python-docx", "Gemini API (where configured)"],
    summary:
      "An AI-powered resume analysis application that helps job seekers evaluate their resumes against job descriptions and identify opportunities for improvement.",
    description: [
      "An AI-powered resume analysis application that helps job seekers evaluate their resumes against job descriptions and identify opportunities for improvement.",
      "Resume upload and analysis.",
      "ATS score evaluation.",
      "Job description matching.",
      "Missing skills identification.",
      "Resume improvement suggestions."
    ],
    role: "Sole Developer",
    highlights: [
      "Supports resume upload and structured text extraction using PyPDF2 and python-docx.",
      "Evaluates ATS alignment and compares candidate skills against target job descriptions.",
      "Identifies missing skills and generates actionable resume improvement suggestions.",
      "Presents visual feedback inside an interactive Streamlit and Plotly interface, with Gemini API support where configured."
    ],
    stats: [
      { label: "Input Formats", value: "PDF / DOCX" },
      { label: "Core Engine", value: "Python + AI" },
      { label: "Visual Layer", value: "Plotly UI" }
    ],
    visualType: "ats"
  },
  {
    id: "project-2",
    title: "Real-Time Object Detection System",
    status: "In Progress",
    technologies: ["Python", "YOLO", "OpenCV", "Computer Vision"],
    summary:
      "A computer vision project designed to identify and detect objects from visual input using YOLO and OpenCV. The system aims to recognize multiple objects and display their detection results.",
    description: [
      "A computer vision project designed to identify and detect objects from visual input using YOLO and OpenCV. The system aims to recognize multiple objects and display their detection results.",
      "Real-time object detection.",
      "Object identification and classification.",
      "Bounding box visualization.",
      "Confidence score display.",
      "Video or camera-based object detection (when implemented)."
    ],
    role: "Sole Developer",
    highlights: [
      "Designed around YOLO inference pipelines for multi-object identification and classification.",
      "Draws bounding boxes and displays confidence scores directly on processed visual frames via OpenCV.",
      "Built to support visual inputs including video and camera-based detection as implementation progresses.",
      "Currently under active development to refine detection flow and frame handling."
    ],
    stats: [
      { label: "Project Status", value: "In Progress" },
      { label: "Detection Model", value: "YOLO" },
      { label: "Vision Pipeline", value: "OpenCV" }
    ],
    visualType: "cv"
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Python Full Stack Developer Intern",
    organization: "EduSkills Foundation",
    type: "Internship / Practical Training",
    description: [
      "Completed practical training in Python Full Stack Development.",
      "Gained experience in Python programming concepts.",
      "Learned application development fundamentals.",
      "Improved problem-solving and debugging skills."
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Python Full Stack Developer",
    issuer: "Industry Accredited Course"
  },
  {
    id: "cert-2",
    title: "Tech Saksham",
    issuer: "Microsoft, SAP & Edunet Foundation"
  },
  {
    id: "cert-3",
    title: "Employability Skills - Job Ready Virtual Internship",
    issuer: "Virtual Experience Program"
  },
  {
    id: "cert-4",
    title: "Foundations of Modern Machine Learning",
    issuer: "Academic or Industry Specialization"
  }
];

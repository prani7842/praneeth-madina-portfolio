import { personalInfo, educationHistory, skills, projects, experiences, certifications } from "../data";

export function downloadResume(): void {
  const resumeText = [
    `${personalInfo.name.toUpperCase()}`,
    `${personalInfo.role}`,
    `Location: ${personalInfo.location}`,
    `Email: ${personalInfo.email} | Phone: ${personalInfo.phone}`,
    `GitHub: ${personalInfo.github}`,
    `LinkedIn: ${personalInfo.linkedin}`,
    ``,
    `================================================================`,
    `CAREER SUMMARY`,
    `================================================================`,
    `${personalInfo.objective}`,
    ``,
    `================================================================`,
    `EDUCATION`,
    `================================================================`,
    ...educationHistory.map(
      (edu) =>
        `• ${edu.degree}\n  ${edu.institution}${edu.university ? ` (${edu.university})` : ""} | ${edu.timeline} | ${edu.performance}`
    ),
    ``,
    `================================================================`,
    `TECHNICAL SKILLS`,
    `================================================================`,
    `• Programming Languages: ${skills.filter((s) => s.category === "Programming Languages").map((s) => s.name).join(", ")}`,
    `• Machine Learning: ${skills.filter((s) => s.category === "Machine Learning").map((s) => s.name).join(", ")}`,
    `• AI and Computer Vision: ${skills.filter((s) => s.category === "AI and Computer Vision").map((s) => s.name).join(", ")}`,
    `• Data Handling: ${skills.filter((s) => s.category === "Data Handling").map((s) => s.name).join(", ")}`,
    `• Tools and Technologies: ${skills.filter((s) => s.category === "Tools and Technologies").map((s) => s.name).join(", ")}`,
    ``,
    `================================================================`,
    `PROJECTS`,
    `================================================================`,
    ...projects.map(
      (proj) =>
        `• ${proj.title} [${proj.status}]\n  Technologies: ${proj.technologies.join(", ")}\n  ${proj.summary}\n${proj.description
          .slice(1)
          .map((item) => `  - ${item}`)
          .join("\n")}`
    ),
    ``,
    `================================================================`,
    `INTERNSHIP EXPERIENCE`,
    `================================================================`,
    ...experiences.map(
      (exp) =>
        `• ${exp.title} — ${exp.organization}\n${exp.description.map((d) => `  - ${d}`).join("\n")}`
    ),
    ``,
    `================================================================`,
    `CERTIFICATIONS`,
    `================================================================`,
    ...certifications.map((c) => `• ${c.title} (${c.issuer})`),
    ``,
    `================================================================`,
    `AREAS OF INTEREST`,
    `================================================================`,
    `${personalInfo.interests.join(" • ")}`,
    ``
  ].join("\n");

  const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Madina_Praneeth_ML_Engineer_Resume.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

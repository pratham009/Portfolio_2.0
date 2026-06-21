export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["C#", "TypeScript", "JavaScript / Node.js", "Java", "Python", "SQL"],
  },
  {
    id: "backend",
    label: "Backend Frameworks",
    items: ["ASP.NET Core", "Web API", "Express.js", "Spring Boot", "FastAPI"],
  },
  {
    id: "api",
    label: "API & Integration",
    items: ["RESTful APIs", "WebSockets", "JWT Auth", "OAuth2", "Swagger / OpenAPI"],
  },
  {
    id: "data",
    label: "Databases",
    items: ["MS SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Entity Framework"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: ["Azure", "Docker", "Kubernetes", "CI/CD", "GitHub Actions"],
  },
  {
    id: "quality",
    label: "Security & Quality",
    items: ["HIPAA Compliance", "RBAC", "Input Validation", "Unit Testing"],
  },
  {
    id: "frontend",
    label: "Frontend (Supporting)",
    items: ["Angular", "TypeScript", "HTML / CSS", "API Integration"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git", "Postman", "JUnit", "PyTest", "Linux / Unix", "Agile / Scrum"],
  },
];

export const certifications = [
  { name: "SQL Essential Training", issuer: "LinkedIn Learning", date: "May 2025" },
  { name: "Software Development Life Cycle (SDLC)", issuer: "LinkedIn Learning", date: "Nov 2025" },
  { name: "Fundamentals of Backend Engineering", issuer: "Hussein Nasser / Udemy", date: "July 2026" },
  { name: "Fundamentals of Database Engineering", issuer: "Hussein Nasser / Udemy", date: "July 2026" },
];

export const education = [
  {
    school: "University of Windsor",
    degree: "Master of Engineering (M.Eng), Electrical and Computer Engineering",
    location: "Ontario, Canada",
    date: "Jan 2024 – Apr 2025",
  },
  {
    school: "Parul University",
    degree: "Bachelor of Technology, Computer Science and Engineering",
    location: "India",
    date: "Jul 2019 – Apr 2023",
  },
];

export const leadership = [
  {
    org: "HeadXHunters Gaming Organization",
    role: "Co-Founder & Manager",
    date: "Dec 2021 – Nov 2022",
    bullets: [
      "Co-founded and ran a competitive gaming org — 20+ players across 3 teams, owning recruitment and performance coordination",
      "Grew and moderated a 700+ member Discord, shipping automated moderation bots and engagement analytics",
    ],
  },
  {
    org: "University of Windsor",
    role: "Peer Mentor",
    date: "Jun 2024 – Jan 2025",
    bullets: [
      "Mentored 15+ graduate students on academic planning and course selection",
      "Gave technical guidance on programming assignments; supported international students adapting to Canadian academic life",
    ],
  },
];

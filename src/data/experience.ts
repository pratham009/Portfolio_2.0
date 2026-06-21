export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  kind: "engineering" | "manufacturing";
  bullets: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    id: "socomec",
    company: "Socomec Group",
    role: "Transformer Coil Winder",
    location: "Brampton, Ontario, Canada",
    start: "Jul 2025",
    end: "Present",
    kind: "manufacturing",
    bullets: [
      "Ran coil winding machines to build transformer coils with tight precision.",
      "Wrapped coil cores in layered insulation for reliable electrical isolation.",
      "Applied copper foil shielding to reduce losses and improve performance.",
      "Wound variable-width foil—55mm first, then 30mm—to match the design exactly.",
      "Completed multi-stage coil turns while keeping every dimension within spec.",
    ],
  },
  {
    id: "linamar",
    company: "Linamar Corporation",
    role: "Production Associate",
    location: "Windsor, Ontario, Canada",
    start: "Apr 2024",
    end: "Apr 2025",
    kind: "manufacturing",
    bullets: [
      "Operated high-precision CNC machines for parts used by Chrysler, Ford, and GMC.",
      "Read blueprints and verified measurements with calipers and micrometers.",
      "Kept production quality aligned with ISO inspection standards.",
      "Troubleshot machine issues quickly to avoid downtime.",
      "Logged machine settings and QA checks for traceability.",
    ],
  },
  {
    id: "healthcare-informatics",
    company: "Healthcare Informatics Pvt Limited",
    role: "Backend Software Engineer",
    location: "India",
    start: "May 2023",
    end: "Dec 2023",
    kind: "engineering",
    bullets: [
      "Built REST APIs in ASP.NET Core and kept the service stable with proactive monitoring.",
      "Cut API response times by 35% through caching, pagination, and SQL tuning.",
      "Added JWT and OAuth2 authentication with consistent error handling.",
      "Worked in Agile sprints on code reviews, documentation, and cross-team collaboration.",
    ],
    stack: ["ASP.NET Core", "Web API", "JWT", "OAuth2", "SQL Server"],
  },
  {
    id: "ks-technologies",
    company: "KS Technologies",
    role: "Backend Developer",
    location: "Gujarat, India",
    start: "Sep 2022",
    end: "Mar 2023",
    kind: "engineering",
    bullets: [
      "Built and maintained Java REST APIs for Android clients with real traffic.",
      "Designed normalized MySQL schemas and tuned queries for changing workloads.",
      "Tested APIs in Postman and kept error handling consistent.",
      "Worked closely with mobile developers to shorten feedback loops.",
    ],
    stack: ["Java", "MySQL", "Postman", "REST"],
  },
];

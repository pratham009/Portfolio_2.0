export type Project = {
  id: string;
  name: string;
  tag: string;
  description: string;
  bullets: string[];
  stack: string[];
  stats: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "sportz",
    name: "Sportz",
    tag: "Real-time platform",
    description:
      "A sports commentary platform built on WebSockets, designed to stay fast and reliable under real load.",
    bullets: [
      "Built a WebSocket pub/sub system that keeps thousands of clients grouped efficiently and under 50ms latency.",
      "Created match-management CRUD in Express.js with Zod for clean validation.",
      "Added Arcjet rate limiting and DDoS protection before the WebSocket upgrade.",
      "Designed a normalized PostgreSQL schema with Drizzle ORM and real-time performance monitoring.",
    ],
    stack: ["Express.js", "WebSockets", "PostgreSQL", "Drizzle ORM", "Zod", "Arcjet"],
    stats: [
      { label: "msg latency", value: "<50ms" },
      { label: "concurrent clients", value: "1000s" },
    ],
  },
  {
    id: "phishing-detection",
    name: "Phishing Detection Pipeline",
    tag: "ML backend",
    description:
      "A backend service that automates phishing detection for large batches of data.",
    bullets: [
      "Built a FastAPI service on Azure App Service to process over 50,000 records a day.",
      "Packaged it with Docker and ran it on Azure Kubernetes Service.",
      "Cut total processing time from two hours to about 45 minutes.",
    ],
    stack: ["FastAPI", "Docker", "Azure AKS", "Python"],
    stats: [
      { label: "records / day", value: "50K+" },
      { label: "processing time", value: "2hr → 45min" },
    ],
  },
  {
    id: "steam-api",
    name: "Steam Game Analysis API",
    tag: "Data API",
    description:
      "A REST API that serves aggregated game analytics from a large dataset.",
    bullets: [
      "Ingested more than 10GB of game data into a normalized PostgreSQL store.",
      "Built analytics endpoints across 50,000+ game records.",
    ],
    stack: ["PostgreSQL", "REST API", "Python"],
    stats: [
      { label: "data processed", value: "10GB+" },
      { label: "game records", value: "50K+" },
    ],
  },
];

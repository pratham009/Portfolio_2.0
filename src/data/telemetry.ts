export type Telemetry = {
  id: string;
  label: string;
  value: string;
  detail: string;
};

export const telemetry: Telemetry[] = [
  { id: "uptime", label: "UPTIME", value: "99.8%", detail: "Healthcare Informatics API" },
  { id: "latency", label: "RESPONSE TIME", value: "-35%", detail: "via caching + query tuning" },
  { id: "ws-latency", label: "MSG LATENCY", value: "<50ms", detail: "Sportz WebSocket core" },
  { id: "throughput", label: "DAILY THROUGHPUT", value: "50K+", detail: "records / day, phishing pipeline" },
  { id: "tolerance", label: "PART TOLERANCE", value: "±0.01mm", detail: "CNC precision, Linamar" },
  { id: "community", label: "COMMUNITY", value: "700+", detail: "Discord members moderated" },
];

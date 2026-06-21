import { certifications } from "@/data/skills";
import { BadgeCheck } from "lucide-react";

export function Certifications() {
  return (
    <div className="border border-line bg-panel/50 p-5">
      <h3 className="mb-4 font-mono text-xs font-medium tracking-wider text-signal-dim">
        CERTIFICATIONS
      </h3>
      <div className="space-y-3">
        {certifications.map((c) => (
          <div key={c.name} className="flex items-start gap-3">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-copper-bright" />
            <div>
              <p className="text-sm text-text">{c.name}</p>
              <p className="font-mono text-[11px] text-text-faint">
                {c.issuer} — {c.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

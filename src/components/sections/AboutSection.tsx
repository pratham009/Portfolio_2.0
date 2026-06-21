import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, leadership } from "@/data/skills";
import { GraduationCap, Users } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          path="~/about"
          title="Background"
          description="My education and community experience taught me how to build systems for people, not just for myself."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {/* Education */}
          <div className="border border-line bg-panel/50 p-6">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-wider text-signal-dim">
              <GraduationCap className="h-4 w-4" />
              EDUCATION
            </div>
            <div className="space-y-5">
              {education.map((e) => (
                <div key={e.school}>
                  <p className="font-mono text-sm font-medium text-text">{e.school}</p>
                  <p className="mt-1 text-sm text-text-dim">{e.degree}</p>
                  <p className="mt-1 font-mono text-[11px] text-text-faint">
                    {e.location} — {e.date}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership */}
          <div className="border border-line bg-panel/50 p-6">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-wider text-signal-dim">
              <Users className="h-4 w-4" />
              LEADERSHIP & COMMUNITY
            </div>
            <div className="space-y-5">
              {leadership.map((l) => (
                <div key={l.org}>
                  <p className="font-mono text-sm font-medium text-text">
                    {l.role} — {l.org}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-text-faint">{l.date}</p>
                  <ul className="mt-2 space-y-1.5">
                    {l.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed text-text-dim">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-copper-bright" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

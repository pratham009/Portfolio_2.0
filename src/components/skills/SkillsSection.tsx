import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCategory } from "./SkillCategory";
import { Certifications } from "./Certifications";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          path="~/skills"
          title="Loadout"
          description="A snapshot of the tools and technologies I use in real work, not just buzzwords."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <SkillCategory key={group.id} group={group} index={idx} />
          ))}
          <Certifications />
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          path="~/projects"
          title="Builds"
          description="Three real systems built to scale. Click a card to open the details."
        />

        <div className="space-y-4">
          {projects.map((p, idx) => (
            <ProjectCard key={p.id} project={p} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

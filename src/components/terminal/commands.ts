import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export type TerminalLine = {
  type: "text" | "success" | "error" | "muted" | "link";
  content: string;
  href?: string;
};

type CommandResult = TerminalLine[];

function line(content: string, type: TerminalLine["type"] = "text"): TerminalLine {
  return { content, type };
}

export const commandList = [
  "whoami",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
  "location",
  "sudo hire-me",
  "clear",
  "help",
] as const;

export function runCommand(raw: string): CommandResult {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "":
      return [];

    case "help":
      return [
        line("Commands you can use:", "muted"),
        ...commandList.map((c) => line(`  → ${c}`, "text")),
      ];

    case "whoami":
      return [
        line(`${profile.name}, ${profile.credential}`, "success"),
        line(profile.role, "text"),
        line(profile.tagline, "muted"),
      ];

    case "about":
      return [line(profile.summary, "text")];

    case "location":
      return [
        line(profile.location, "success"),
        line("relocation: yes, anywhere in Canada", "muted"),
      ];

    case "experience":
      return [
        line(`I’ve worked in ${experience.length} roles:`, "muted"),
        ...experience.map((e) =>
          line(`  [${e.start} – ${e.end}] ${e.role} @ ${e.company}`, "text")
        ),
        line("→ check the full log below", "muted"),
      ];

    case "projects":
      return [
        line(`I’ve shipped ${projects.length} projects:`, "muted"),
        ...projects.map((p) => line(`  → ${p.name} — ${p.tag}`, "text")),
      ];

    case "skills":
      return [
        line(`Skills grouped by area:`, "muted"),
        ...skillGroups.map((g) => line(`  ${g.label}: ${g.items.slice(0, 3).join(", ")}...`, "text")),
      ];

    case "contact":
      return [
        line(profile.email, "link"),
        line(profile.phone, "text"),
        line("linkedin → " + profile.linkedin, "link"),
        line("github → " + profile.github, "link"),
      ];

    case "sudo hire-me":
      return [
        line("got it.", "success"),
        line("taking you to the contact panel...", "muted"),
      ];

    case "clear":
      return [{ type: "text", content: "__CLEAR__" }];

    default:
      return [
        line(`command not found: ${raw}`, "error"),
        line("type 'help' to see available commands", "muted"),
      ];
  }
}

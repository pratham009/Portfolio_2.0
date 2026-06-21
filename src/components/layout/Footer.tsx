import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[11px] text-text-faint md:flex-row">
        <span>
          {profile.name} — {new Date().getFullYear()}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-signal" />
          built with Next.js, deployed nowhere yet — talk to me
        </span>
      </div>
    </footer>
  );
}

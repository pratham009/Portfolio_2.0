type SectionHeadingProps = {
  path: string;
  title: string;
  description?: string;
};

/**
 * SectionHeading — renders section titles as a file path
 * (e.g. ~/experience/log) which doubles as in-world navigation
 * flavor for the "engineer's console" concept, plus a large
 * display title underneath.
 */
export function SectionHeading({ path, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="mb-3 flex items-center gap-2 font-mono text-xs tracking-wider text-signal-dim">
        <span className="text-text-faint">$</span>
        <span>cd {path}</span>
      </div>
      <h2 className="text-balance font-mono text-3xl font-medium tracking-tight text-text md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-balance text-sm leading-relaxed text-text-dim md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

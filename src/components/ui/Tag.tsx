type TagProps = {
  children: React.ReactNode;
  variant?: "default" | "copper" | "signal";
};

const variants = {
  default: "border-line-bright text-text-dim",
  copper: "border-copper/40 text-copper-bright",
  signal: "border-signal/40 text-signal",
};

export function Tag({ children, variant = "default" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 font-mono text-[11px] tracking-wide ${variants[variant]}`}
    >
      {children}
    </span>
  );
}

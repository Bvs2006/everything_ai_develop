import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "amber" | "cyan" | "white" | "good" | "bad";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "border-zinc-800 bg-zinc-900 text-zinc-300",
    white: "border-white/30 bg-white/10 text-white",
    amber: "border-zinc-700 bg-zinc-800 text-zinc-100",
    cyan: "border-zinc-700 bg-zinc-800 text-zinc-200",
    good: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    bad: "border-red-500/30 bg-red-500/10 text-red-400",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs",
        tones[tone] || tones.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}

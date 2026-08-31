import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "panel p-5 transition-all duration-200 hover:border-zinc-500 hover:bg-zinc-900/60 hover:shadow-glow",
        className
      )}
      {...props}
    />
  );
}

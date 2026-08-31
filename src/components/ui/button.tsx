import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-white text-black font-semibold hover:bg-zinc-200 shadow-sm",
        secondary:
          "border border-zinc-700 bg-zinc-900/90 text-zinc-100 hover:bg-zinc-800 hover:border-zinc-500",
        ghost: "text-zinc-400 hover:text-white hover:bg-zinc-800/80",
        link: "text-zinc-200 underline-offset-4 hover:text-white hover:underline",
        outline: "border border-zinc-700 text-zinc-200 hover:bg-zinc-800 hover:text-white",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4 text-sm",
        lg: "h-11 px-6 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

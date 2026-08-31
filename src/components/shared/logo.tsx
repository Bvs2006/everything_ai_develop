import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
  href?: string;
  useImage?: boolean;
}

export function ValknutIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="bwGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#FFFFFF" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Pure White and Black Valknut Interlocking Geometry */}
      <g stroke="#FFFFFF" strokeWidth="6.5" strokeLinejoin="miter" strokeMiterlimit="3" filter="url(#bwGlow)">
        {/* Top Triangle */}
        <polygon points="50,6 88,72 12,72" fill="none" opacity="0.95" />
        {/* Left Triangle */}
        <polygon points="30,40 68,90 2,90" fill="none" opacity="0.85" />
        {/* Right Triangle */}
        <polygon points="70,40 98,90 32,90" fill="none" opacity="0.85" />
      </g>
    </svg>
  );
}

export function PlatformLogo({
  size = "md",
  showText = true,
  className = "",
  href,
  useImage = true,
}: LogoProps) {
  const sizeMap = {
    sm: { container: "h-7 w-7", imgPx: 28, text: "text-sm" },
    md: { container: "h-8 w-8", imgPx: 32, text: "text-base sm:text-lg" },
    lg: { container: "h-11 w-11", imgPx: 44, text: "text-xl sm:text-2xl" },
    xl: { container: "h-16 w-16", imgPx: 64, text: "text-2xl sm:text-3xl" },
  };

  const currentSize = sizeMap[size];

  const content = (
    <div className={`flex items-center gap-2.5 font-display font-semibold tracking-tight ${className}`}>
      <div
        className={`relative flex ${currentSize.container} shrink-0 items-center justify-center overflow-hidden rounded-md border border-white/20 bg-black/90 p-0.5 shadow-sm transition-all duration-200 group-hover:border-white/60 group-hover:shadow-[0_0_12px_rgba(255,255,255,0.2)]`}
      >
        {useImage ? (
          <Image
            src="/logo.png"
            alt="Everything AI Develop Logo"
            width={currentSize.imgPx}
            height={currentSize.imgPx}
            className="h-full w-full object-contain rounded-sm transition-transform duration-200 group-hover:scale-105"
            priority
          />
        ) : (
          <ValknutIcon className="h-full w-full p-0.5" />
        )}
      </div>
      {showText && (
        <span className={`text-white ${currentSize.text} font-display tracking-tight`}>
          everything<span className="text-zinc-400">.ai</span>develop
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}

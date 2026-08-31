"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CommandItem {
  label: string;
  cmd: string;
}

const COMMANDS: CommandItem[] = [
  { label: "npm", cmd: "npx everything-ai@latest init" },
  { label: "pnpm", cmd: "pnpm dlx everything-ai init" },
  { label: "pip", cmd: "pip install everything-ai-sdk" },
  { label: "bun", cmd: "bunx everything-ai init" },
  { label: "curl", cmd: "curl -sSf https://everythingaidevelop.com/install.sh | sh" },
];

export function HeroCli() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const activeItem = COMMANDS[activeTab];
  const commandText = activeItem?.cmd ?? (COMMANDS[0]?.cmd || "npx everything-ai@latest init");

  const handleCopy = () => {
    navigator.clipboard.writeText(commandText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/90 shadow-2xl backdrop-blur-xl transition-all hover:border-zinc-700">
      {/* Top terminal bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-zinc-400" />
            <span>quickstart-cli</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1">
          {COMMANDS.map((c, i) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                activeTab === i
                  ? "bg-zinc-800 text-white font-medium shadow-sm"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Code body with copy action */}
      <div className="flex items-center justify-between px-4 py-3.5 font-mono text-xs sm:text-sm">
        <div className="flex items-center gap-2 overflow-x-auto text-zinc-200">
          <span className="text-zinc-500 select-none">$</span>
          <span className="text-white">{commandText}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy command"
          className="ml-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}

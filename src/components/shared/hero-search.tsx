"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";

const QUICK_TAGS = [
  { label: "LangChain", href: "/search?q=LangChain" },
  { label: "LlamaIndex", href: "/search?q=LlamaIndex" },
  { label: "Vercel AI", href: "/search?q=Vercel" },
  { label: "PydanticAI", href: "/search?q=Pydantic" },
  { label: "Supabase", href: "/search?q=Supabase" },
  { label: "RAG", href: "/search?q=RAG" },
];

export function HeroSearch() {
  const router = useRouter();
  const [value, setValue] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
  }

  return (
    <div className="w-full space-y-3">
      <form
        onSubmit={onSubmit}
        role="search"
        className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3.5 font-mono text-sm shadow-2xl transition-all focus-within:border-zinc-500 focus-within:ring-2 focus-within:ring-white/10 backdrop-blur-md"
      >
        <Search className="h-4 w-4 shrink-0 text-zinc-400" />
        <span className="select-none font-bold text-zinc-500">$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          type="search"
          autoComplete="off"
          placeholder="Search frameworks, SDKs, tools, templates…"
          aria-label="Search the registry"
          className="w-full bg-transparent text-white placeholder:text-zinc-500 focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <kbd className="hidden rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400 sm:inline-block">
            Enter ↵
          </kbd>
          <span className="h-4 w-2 animate-blink bg-white" aria-hidden="true" />
        </div>
      </form>

      {/* Quick suggestions tags */}
      <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
        <span className="text-zinc-500">Trending:</span>
        {QUICK_TAGS.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className="rounded-md border border-zinc-800/80 bg-zinc-900/60 px-2.5 py-1 text-zinc-400 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

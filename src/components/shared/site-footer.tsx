import Link from "next/link";
import { PlatformLogo } from "@/components/shared/logo";
import { Github, Twitter, Disc as Discord, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const COLUMNS = [
  {
    title: "Catalog",
    links: [
      { href: "/frameworks", label: "AI Frameworks" },
      { href: "/sdks", label: "Client SDKs" },
      { href: "/tools", label: "Developer Tools" },
      { href: "/templates", label: "Starter Templates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/articles", label: "Technical Articles" },
      { href: "/community/discussions", label: "Forum Discussions" },
      { href: "/community/projects", label: "Community Showcase" },
      { href: "/search", label: "Registry Search" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { href: "/community", label: "Developer Community" },
      { href: "/admin", label: "Admin Console" },
      { href: "https://supabase.com", label: "Supabase Database" },
      { href: "https://github.com", label: "GitHub Repository" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800/80 bg-black text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Left brand info & newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <PlatformLogo href="/" size="md" />
            <p className="max-w-sm text-sm text-zinc-400 leading-relaxed">
              The package registry and architecture network for developers building autonomous AI
              agents, RAG systems, and full-stack AI applications.
            </p>

            {/* Operational status pill */}
            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-zinc-300">Registry & API Operational</span>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white transition-colors"
              >
                <Discord className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-semibold mb-4">
                {col.title}
              </p>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-zinc-400 hover:text-white transition-colors duration-150"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-8 sm:flex-row font-mono text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Everything AI Develop. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/articles" className="hover:text-zinc-300">
              Documentation
            </Link>
            <Link href="/community" className="hover:text-zinc-300">
              Community Guidelines
            </Link>
            <Link href="/search" className="hover:text-zinc-300">
              Registry API
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

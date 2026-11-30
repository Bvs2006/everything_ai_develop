"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  Layers,
  Cpu,
  Wrench,
  FileCode2,
  BookOpen,
  Users,
  Bot,
  Sparkles,
  MessageSquare,
  Compass,
  Search,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlatformLogo } from "@/components/shared/logo";

interface NavItem {
  title: string;
  href: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface NavSection {
  label: string;
  items: NavItem[];
  footerLink?: {
    label: string;
    href: string;
  };
}

const NAV_SECTIONS: NavSection[] = [
  {
    label: "Product",
    footerLink: { label: "View all catalog items", href: "/search" },
    items: [
      {
        title: "Frameworks",
        href: "/frameworks",
        description: "AI agent orchestration and LLM application frameworks",
        icon: Layers,
      },
      {
        title: "SDKs",
        href: "/sdks",
        description: "Official and community developer client libraries",
        icon: Cpu,
      },
      {
        title: "Tools & Utilities",
        href: "/tools",
        description: "CLI tools, vector databases, and observability suites",
        icon: Wrench,
      },
      {
        title: "Templates",
        href: "/templates",
        description: "Production-ready starter kits and boilerplates",
        icon: FileCode2,
        badge: "New",
      },
    ],
  },
  {
    label: "Solutions",
    footerLink: { label: "Explore community projects", href: "/community/projects" },
    items: [
      {
        title: "AI Agents & Autonomous Workflows",
        href: "/frameworks",
        description: "Build robust multi-agent orchestration systems",
        icon: Bot,
      },
      {
        title: "Full-Stack AI Starters",
        href: "/templates",
        description: "Kickstart AI SaaS with Next.js, Prisma, and Supabase",
        icon: Sparkles,
      },
      {
        title: "Community Showcase",
        href: "/community/projects",
        description: "Real-world projects and architectures built by builders",
        icon: Compass,
      },
    ],
  },
  {
    label: "Resources",
    footerLink: { label: "Read the latest tutorials", href: "/articles" },
    items: [
      {
        title: "Articles & Guides",
        href: "/articles",
        description: "In-depth tutorials, benchmarks, and architecture guides",
        icon: BookOpen,
      },
      {
        title: "Discussions & Forum",
        href: "/community/discussions",
        description: "Ask questions, share insights, and get project feedback",
        icon: MessageSquare,
      },
      {
        title: "Developer Community",
        href: "/community",
        description: "Connect with engineers and contributors in AI",
        icon: Users,
      },
      {
        title: "Registry Search",
        href: "/search",
        description: "Full-text search across all packages, tools, and docs",
        icon: Search,
      },
    ],
  },
];

export function SiteHeader() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown on click outside or escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleDropdown = (label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  };

  const toggleMobileSection = (label: string) => {
    setMobileExpandedSection((prev) => (prev === label ? null : label));
  };

  return (
    <header className="sticky top-0 z-50 isolate border-b border-zinc-800/80 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <PlatformLogo href="/" size="md" />

          {/* Desktop Navigation */}
          <nav ref={navRef} className="hidden items-center gap-1 md:flex" onMouseLeave={handleMouseLeave}>
            {NAV_SECTIONS.map((section) => {
              const isOpen = activeDropdown === section.label;
              return (
                <div
                  key={section.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(section.label)}
                >
                  <button
                    type="button"
                    onClick={() => toggleDropdown(section.label)}
                    aria-expanded={isOpen}
                    className={`group inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                      isOpen
                        ? "bg-zinc-900 text-white"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span>{section.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:text-zinc-200 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Panel */}
                  {isOpen && (
                    <div
                      className="absolute left-0 top-full z-50 mt-1.5 w-80 rounded-xl border border-zinc-800 bg-zinc-950 p-3 shadow-2xl backdrop-blur-lg animate-in fade-in slide-in-from-top-2 duration-150 sm:w-96"
                      onMouseEnter={() => handleMouseEnter(section.label)}
                    >
                      <div className="space-y-1">
                        {section.items.map((item) => {
                          const IconComponent = item.icon;
                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-zinc-900/90"
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-black text-zinc-300 transition-colors group-hover:border-zinc-600 group-hover:text-white group-hover:bg-zinc-800">
                                <IconComponent className="h-4 w-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                                    {item.title}
                                  </span>
                                  {item.badge && (
                                    <span className="rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.2 font-mono text-[10px] font-medium text-zinc-300">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {section.footerLink && (
                        <div className="mt-2 border-t border-zinc-800/80 pt-2 px-1">
                          <Link
                            href={section.footerLink.href}
                            onClick={() => setActiveDropdown(null)}
                            className="flex items-center justify-between text-xs font-mono text-zinc-300 hover:text-white transition-colors p-1"
                          >
                            <span>{section.footerLink.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="hidden items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-400 hover:border-zinc-600 hover:text-zinc-200 sm:flex transition-colors"
          >
            <Search className="h-3.5 w-3.5 text-zinc-400" />
            <span>search registry…</span>
            <kbd className="ml-1 rounded border border-zinc-700 bg-black px-1.5 py-0.5 text-[10px] text-zinc-400">
              /
            </kbd>
          </Link>

          <Link href="/auth/signin">
            <Button variant="secondary" size="sm">
              Sign in
            </Button>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-zinc-800 bg-zinc-950 px-4 py-4 md:hidden">
          <div className="space-y-2">
            {NAV_SECTIONS.map((section) => {
              const isExpanded = mobileExpandedSection === section.label;
              return (
                <div key={section.label} className="rounded-lg border border-zinc-800 bg-black/60 p-2">
                  <button
                    type="button"
                    onClick={() => toggleMobileSection(section.label)}
                    className="flex w-full items-center justify-between px-2 py-1.5 text-left text-sm font-semibold text-white"
                  >
                    <span>{section.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 transition-transform ${
                        isExpanded ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-2 space-y-1 pl-2 pt-1 border-t border-zinc-800">
                      {section.items.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-zinc-400 hover:bg-zinc-900 hover:text-white"
                          >
                            <IconComponent className="h-4 w-4 text-zinc-400" />
                            <span>{item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2">
              <Link
                href="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-md border border-zinc-800 bg-black px-3 py-2 text-sm font-mono text-zinc-400 hover:text-white"
              >
                <Search className="h-4 w-4 text-zinc-400" />
                <span>Search Registry</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

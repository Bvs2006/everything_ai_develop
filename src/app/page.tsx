import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroSearch } from "@/components/shared/hero-search";
import { HeroCli } from "@/components/shared/hero-cli";
import { ValknutIcon } from "@/components/shared/logo";
import {
  Layers,
  Cpu,
  Wrench,
  FileCode2,
  Sparkles,
  ArrowRight,
  Database,
  Users,
  ShieldCheck,
  Zap,
  Star,
  BookOpen,
} from "lucide-react";

const CATEGORIES = [
  {
    href: "/frameworks",
    label: "AI Frameworks",
    cmd: "npx create-ai-agent",
    count: "frameworks",
    icon: Layers,
    description: "Agent orchestration & LLM application frameworks",
  },
  {
    href: "/sdks",
    label: "Client SDKs",
    cmd: "npm i @ai/sdk",
    count: "sdks",
    icon: Cpu,
    description: "Official & community client libraries across languages",
  },
  {
    href: "/tools",
    label: "Developer Tools",
    cmd: "brew install ai-tools",
    count: "tools",
    icon: Wrench,
    description: "Vector stores, evaluators, and observability platforms",
  },
  {
    href: "/templates",
    label: "Starter Templates",
    cmd: "git clone ai-starter",
    count: "templates",
    icon: FileCode2,
    description: "Production-ready boilerplates with Next.js & Supabase",
  },
] as const;

const METRICS = [
  { label: "Indexed Frameworks & SDKs", value: "150+", icon: Layers },
  { label: "Community Builders", value: "10,000+", icon: Users },
  { label: "Starter Boilerplates", value: "50+", icon: Zap },
  { label: "Open Access & Verified", value: "100%", icon: ShieldCheck },
];

export const revalidate = 60;

export default async function HomePage() {
  const [frameworkCount, sdkCount, toolCount, templateCount, featured, latestArticles] =
    await Promise.all([
      prisma.framework.count({ where: { published: true } }).catch(() => 0),
      prisma.sdk.count({ where: { published: true } }).catch(() => 0),
      prisma.tool.count({ where: { published: true } }).catch(() => 0),
      prisma.template.count({ where: { published: true } }).catch(() => 0),
      prisma.framework
        .findMany({
          where: { published: true },
          orderBy: { stars: "desc" },
          take: 6,
          include: { category: true, tags: true },
        })
        .catch(() => []),
      prisma.article
        .findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 })
        .catch(() => []),
    ]);

  const counts: Record<string, number> = {
    frameworks: frameworkCount,
    sdks: sdkCount,
    tools: toolCount,
    templates: templateCount,
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-gradient-to-b from-black via-zinc-950/80 to-black pt-16 pb-20 sm:pt-24 sm:pb-28">
        {/* Subtle background radial spotlight */}
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-white/[0.04] blur-3xl" />

        {/* Ambient Valknut Watermark */}
        <div className="pointer-events-none absolute -right-16 top-10 opacity-[0.03] select-none">
          <ValknutIcon className="h-[480px] w-[480px] text-white" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1 mb-8 shadow-sm backdrop-blur-md">
              <ValknutIcon className="h-3.5 w-3.5 text-white" />
              <span className="font-mono text-xs text-zinc-300">
                The Registry for Modern AI Development
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.2 font-mono text-[10px] text-zinc-300">
                v2.0
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.15]">
              The Developer Registry for People Building{" "}
              <span className="bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                with AI
              </span>
              .
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg text-zinc-400 sm:text-xl sm:leading-relaxed">
              Discover, compare, and integrate verified AI frameworks, SDKs, developer tools, and
              production templates — powered by Supabase and the open community.
            </p>

            {/* Search Bar */}
            <div className="mt-10 mx-auto max-w-2xl text-left">
              <HeroSearch />
            </div>

            {/* CLI Snippet Quickstart */}
            <div className="mt-6 mx-auto max-w-2xl text-left">
              <HeroCli />
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/frameworks">
                <Button size="lg" variant="primary" className="gap-2 font-semibold">
                  Browse Catalog <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Users className="h-4 w-4 text-zinc-400" /> Join Developer Community
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-b border-zinc-800/80 bg-zinc-950/60 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {METRICS.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-black/50 p-4 transition-all hover:border-zinc-700"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-white">{m.value}</p>
                    <p className="text-xs text-zinc-400">{m.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-2">Explore Ecosystem</p>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Curated by Developers, for Developers
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden font-mono text-sm text-zinc-400 hover:text-white hover:underline sm:inline-flex items-center gap-1"
          >
            <span>Search all items</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link key={cat.href} href={cat.href} className="group">
                <Card className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-white group-hover:border-zinc-600 group-hover:bg-zinc-800 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-zinc-400">
                        {counts[cat.count] ?? 0} items
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-zinc-200">
                      {cat.label}
                    </h3>
                    <p className="mt-1.5 text-xs text-zinc-400 line-clamp-2">{cat.description}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-3">
                    <p className="font-mono text-[11px] text-zinc-400 truncate">$ {cat.cmd}</p>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Frameworks Section */}
      <section className="border-t border-zinc-800/80 bg-zinc-950/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-baseline justify-between">
            <div>
              <p className="eyebrow mb-2">Top Frameworks</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Trending Agent & Orchestration Libraries
              </h2>
            </div>
            <Link
              href="/frameworks"
              className="font-mono text-sm text-zinc-400 hover:text-white hover:underline flex items-center gap-1"
            >
              <span>View all frameworks</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {featured.length === 0 ? (
            <EmptyState label="No frameworks indexed yet. Run database seed to populate." />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((fw) => (
                <Link key={fw.id} href={`/frameworks/${fw.slug}`} className="group">
                  <Card className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white group-hover:text-zinc-200">
                            {fw.name}
                          </h3>
                          {fw.language && (
                            <span className="font-mono text-xs text-zinc-400">{fw.language}</span>
                          )}
                        </div>
                        <Badge tone="white" className="gap-1">
                          <Star className="h-3 w-3 fill-zinc-300" />
                          <span>{fw.stars.toLocaleString()}</span>
                        </Badge>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm text-zinc-400">{fw.description}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-800/80 pt-4">
                      {fw.category && (
                        <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                          {fw.category.name}
                        </span>
                      )}
                      {fw.tags.slice(0, 2).map((t) => (
                        <span
                          key={t.id}
                          className="rounded border border-zinc-800/60 bg-black px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                        >
                          #{t.name}
                        </span>
                      ))}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="border-t border-zinc-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-baseline justify-between">
            <div>
              <p className="eyebrow mb-2">Guides & Research</p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Latest Technical Deep Dives
              </h2>
            </div>
            <Link
              href="/articles"
              className="font-mono text-sm text-zinc-400 hover:text-white hover:underline flex items-center gap-1"
            >
              <span>Read all articles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {latestArticles.length === 0 ? (
            <EmptyState label="No technical articles published yet." />
          ) : (
            <div className="grid gap-5 sm:grid-cols-3">
              {latestArticles.map((a) => (
                <Link key={a.id} href={`/articles/${a.slug}`} className="group">
                  <Card className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-zinc-400" />
                        <span className="pill">{a.readingTimeMin} min read</span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-zinc-200">
                        {a.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-zinc-400">{a.excerpt}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-zinc-800/80 pt-3">
                      <span className="font-mono text-xs text-zinc-400">Read tutorial</span>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Community Call to Action */}
      <section className="border-t border-zinc-800/80 bg-zinc-950 py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-0 opacity-[0.03] select-none">
          <ValknutIcon className="h-96 w-96 text-white" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Build the Next Generation of AI Systems
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Join thousands of engineers sharing frameworks, submitting templates, and debating
              agent architectures in our community forum.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/auth/signup">
                <Button size="lg" variant="primary" className="font-semibold">
                  Create Free Account
                </Button>
              </Link>
              <Link href="/community/discussions">
                <Button size="lg" variant="secondary">
                  Join Discussions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="panel flex flex-col items-center justify-center gap-2 py-16 text-center border-dashed border-zinc-800 bg-zinc-950/40">
      <p className="font-mono text-sm text-zinc-400">{label}</p>
    </div>
  );
}

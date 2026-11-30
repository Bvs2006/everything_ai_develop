import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim().slice(0, 120);
  if (!query) {
    return NextResponse.json({
      frameworks: [],
      sdks: [],
      tools: [],
      articles: [],
      templates: [],
    });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: "Catalog search is temporarily unavailable." },
      { status: 503 },
    );
  }

  const contains = { contains: query, mode: "insensitive" as const };

  try {
    const [frameworks, sdks, tools, articles, templates] = await Promise.all([
      prisma.framework.findMany({
        where: {
          published: true,
          OR: [{ name: contains }, { description: contains }],
        },
        take: 5,
      }),
      prisma.sdk.findMany({
        where: {
          published: true,
          OR: [{ name: contains }, { overview: contains }],
        },
        take: 5,
      }),
      prisma.tool.findMany({
        where: {
          published: true,
          OR: [{ name: contains }, { description: contains }],
        },
        take: 5,
      }),
      prisma.article.findMany({
        where: {
          published: true,
          OR: [{ title: contains }, { excerpt: contains }],
        },
        take: 5,
      }),
      prisma.template.findMany({
        where: {
          published: true,
          OR: [{ name: contains }, { description: contains }],
        },
        take: 5,
      }),
    ]);

    return NextResponse.json({ frameworks, sdks, tools, articles, templates });
  } catch (error) {
    console.error("Catalog search error:", error);
    return NextResponse.json(
      { error: "Catalog search is temporarily unavailable." },
      { status: 503 },
    );
  }
}

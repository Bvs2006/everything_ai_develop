import { randomUUID } from "node:crypto";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function databaseUnavailable() {
  return NextResponse.json(
    {
      message:
        "Account creation is temporarily unavailable. Please try again later.",
    },
    { status: 503 },
  );
}

export async function POST(request: NextRequest) {
  if (!process.env.DATABASE_URL) return databaseUnavailable();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "Please provide valid account details." },
      { status: 400 },
    );
  }

  const input = body as Record<string, unknown>;
  const email =
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json(
      { message: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      { message: "Name must be between 2 and 80 characters." },
      { status: 400 },
    );
  }
  if (password.length < 8 || password.length > 72) {
    return NextResponse.json(
      { message: "Password must be between 8 and 72 characters." },
      { status: 400 },
    );
  }

  try {
    const identity =
      (email.split("@")[0] ?? "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "") || "builder";
    await prisma.user.create({
      data: {
        email,
        name,
        password: await bcrypt.hash(password, 12),
        profile: {
          create: {
            username: `${identity}-${randomUUID().slice(0, 8)}`,
            skills: [],
            interests: [],
          },
        },
      },
      select: { id: true },
    });

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 },
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { message: "Email already in use." },
        { status: 409 },
      );
    }

    console.error("Signup error:", error);
    return databaseUnavailable();
  }
}

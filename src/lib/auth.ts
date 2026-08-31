import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const providers = [
  Credentials({
    name: "Email & Password",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) {
        return null;
      }
      const user = await prisma.user.findUnique({
        where: { email: credentials.email as string },
      });
      if (!user || !user.password) {
        return null;
      }
      const isPasswordValid = await bcrypt.compare(credentials.password as string, user.password);
      if (!isPasswordValid) {
        return null;
      }
      return { id: user.id, email: user.email, name: user.name, image: user.image };
    },
  }),
];

// Optional: Uncomment to add OAuth providers
// if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
//   providers.push(...);
// }

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
        token.id = user.id;
        token.role = dbUser?.role ?? "USER";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as "USER" | "ADMIN";
      }
      return session;
    },
  },
});

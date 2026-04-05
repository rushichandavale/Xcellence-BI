import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Minimal config for edge middleware (no Mongoose/bcrypt — those run only in API routes)
export const authConfig = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      // authorize is intentionally empty here — real logic is in lib/auth.ts
      async authorize() {
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }: { auth: { user?: unknown } | null; request: { nextUrl: URL } }) {
      const isLoggedIn = !!auth?.user;
      const isDashboard =
        nextUrl.pathname.startsWith("/lookup") ||
        nextUrl.pathname.startsWith("/profiles");

      if (isDashboard) return isLoggedIn;
      return true;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
} satisfies Parameters<typeof NextAuth>[0];

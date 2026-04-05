import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthConfig } from "next-auth";

const authConfig: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: {}, password: {} },
      async authorize() {
        // Real authorize logic lives in lib/auth.ts (Node.js runtime)
        // This edge-safe version always returns null; JWT session handles it
        return null;
      },
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isProtected =
        nextUrl.pathname.startsWith("/lookup") ||
        nextUrl.pathname.startsWith("/profiles");
      if (isProtected && !isLoggedIn) {
        return Response.redirect(new URL("/login", nextUrl));
      }
      return true;
    },
  },
};

const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/lookup/:path*", "/profiles/:path*"],
};

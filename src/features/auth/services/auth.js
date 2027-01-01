import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { postAuthBackend } from "./client";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const { ok, data } = await postAuthBackend("/login", {
            email: credentials?.email,
            password: credentials?.password,
          });

          if (!ok || !data?.success || !data?.user) {
            return null;
          }

          return data.user;
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        try {
          const { ok, data } = await postAuthBackend("/google", {
            email: profile?.email || user?.email,
            name: user?.name || profile?.name,
            image: user?.image,
            googleId: account.providerAccountId,
            emailVerified: profile?.email_verified !== false,
          });

          if (!ok || !data?.success || !data?.user) {
            return false;
          }

          user.id = data.user.id;
          user.name = data.user.name;
          user.image = data.user.image || user.image || null;
        } catch {
          return false;
        }
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image || token.picture || null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = token.picture || null;
      }
      return session;
    },
  },
});

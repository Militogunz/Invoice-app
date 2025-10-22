import { MongoDBAdapter } from "@auth/mongodb-adapter"
import NextAuth, { DefaultSession } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import client from "./mongodb-client"


declare module "next-auth" {
  interface Session {
    user : {
      firstName : string;
      secondName : string;
      currency : string;
    } & DefaultSession['user']
  }
}


export const { handlers, auth, signIn, signOut } = NextAuth({
adapter: MongoDBAdapter(client),
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { 
          label: "Email", 
          type: "email",
          placeholder: "your-email@example.com"
        },
        password: { 
          label: "Password", 
          type: "password" 
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Here you would typically:
        // 1. Hash the password and compare with stored hash
        // 2. Query your database to find the user
        // 3. Verify the password
        
        // For demo purposes, using hardcoded credentials
        // In production, replace this with proper database lookup and password verification
        const validEmail = process.env.DEMO_EMAIL || "admin@example.com"
        const validPassword = process.env.DEMO_PASSWORD || "password123"
        
        if (credentials.email === validEmail && credentials.password === validPassword) {
          return {
            id: "1",
            email: credentials.email,
            name: "Demo User",
          }
        }
        
        return null
      }
    })
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      return !!auth
    },
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id
      }
      return token
    },
    session: async ({ session, token }) => {
      if (token) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
})
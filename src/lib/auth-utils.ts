import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

/**
 * Server-side function to require authentication
 * Use this in server components that need authentication
 */
export async function requireAuth() {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  return session
}

/**
 * Server-side function to get current session
 * Returns null if not authenticated
 */
export async function getCurrentSession() {
  return await auth()
}

/**
 * Type definitions for better TypeScript support
 */
export type AuthSession = Awaited<ReturnType<typeof auth>>
export type AuthUser = NonNullable<AuthSession>['user']

/**
 * Placeholder authentication until BetterAuth is implemented
 * For development, use a fixed user ID
 */

export const DEMO_USER_ID = "demo-user-001"

export function getUserId(): string {
  // TODO: Replace with real auth from BetterAuth
  return DEMO_USER_ID
}

export function isAuthenticated(): boolean {
  // TODO: Replace with real auth check
  return true
}

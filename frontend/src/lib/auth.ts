import { z } from "zod";
import type { User } from "@supabase/supabase-js";
import type { TranslationKey } from "@/lib/translations";

export const AUTH_REDIRECTS = ["/", "/explanations", "/games", "/progress", "/tutor"] as const;
export type AuthRedirect = (typeof AUTH_REDIRECTS)[number];

export function parseAuthRedirect(value: unknown): AuthRedirect | undefined {
  return typeof value === "string" && (AUTH_REDIRECTS as readonly string[]).includes(value)
    ? (value as AuthRedirect)
    : undefined;
}

const nameSchema = z.string().trim().min(1).max(100);
const emailSchema = z.string().trim().email().max(255);
const signInPasswordSchema = z.string().min(1);
const signUpPasswordSchema = z.string().min(8);

export function validateAuthFields(input: {
  mode: "signin" | "signup";
  name: string;
  email: string;
  password: string;
}): TranslationKey | null {
  if (input.mode === "signup" && input.name.trim().length === 0) return "nameRequired";
  if (input.mode === "signup" && !nameSchema.safeParse(input.name).success) return "nameTooLong";
  if (!emailSchema.safeParse(input.email).success) return "emailInvalid";
  const passwordSchema = input.mode === "signup" ? signUpPasswordSchema : signInPasswordSchema;
  if (input.password.length === 0) return "passwordRequired";
  if (!passwordSchema.safeParse(input.password).success) return "passwordMin";
  return null;
}

export function authErrorTranslation(error: unknown): TranslationKey {
  const code = error && typeof error === "object" && "code" in error && typeof error.code === "string" ? error.code : "";
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  if (code === "invalid_credentials" || message.includes("invalid login credentials")) return "invalidCredentials";
  if (code === "email_not_confirmed" || message.includes("email not confirmed")) return "emailNotConfirmed";
  if (code.includes("rate_limit") || message.includes("rate limit") || message.includes("too many")) return "authRateLimit";
  if (code === "network" || message.includes("fetch") || message.includes("network")) return "authNetworkError";
  return "authError";
}

export function authDisplayName(user: User): string | null {
  const metadata = user.user_metadata as Record<string, unknown>;
  for (const key of ["display_name", "full_name", "name"]) {
    const value = metadata[key];
    if (typeof value === "string" && value.trim()) return value.trim().slice(0, 100);
  }
  return user.email?.split("@")[0] || null;
}

export const GUEST_CAN_OPEN_VIDEO: boolean = false;
export function validVideoId(value: unknown): string | undefined {
  return typeof value === "string" && /^[a-zA-Z0-9_-]{11}$/.test(value) ? value : undefined;
}

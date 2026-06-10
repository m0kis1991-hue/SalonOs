"use client";
import { createBrowserClient } from "@supabase/ssr";

// We use `any` here so TypeScript doesn't fight us during development.
// In production, replace `any` with the generated Database type from `supabase gen types`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createClient() {
  return createBrowserClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

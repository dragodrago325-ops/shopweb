import { cookies } from "next/headers";

export const ADMIN_COOKIE = "novabyte_admin";
export const DEFAULT_ADMIN_PASSWORD = "novabyte2026";

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === "1";
}

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? DEFAULT_ADMIN_PASSWORD;
}

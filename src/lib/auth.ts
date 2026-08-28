import { cookies } from "next/headers";

export const SESSION_COOKIE = "su_session";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Environment variable ${name} belum diset`);
  return value;
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Token sesi = HMAC-SHA256(AUTH_SECRET, "authorized:" + APP_PASSWORD).
 * Nilainya stabil selama password & secret tidak berubah, jadi pemanggil
 * cukup membandingkan cookie dengan token yang dihitung ulang.
 */
export async function sessionToken(): Promise<string> {
  const secret = requireEnv("AUTH_SECRET");
  const password = requireEnv("APP_PASSWORD");

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`authorized:${password}`),
  );
  return toHex(signature);
}

export async function isValidSession(value: string | undefined): Promise<boolean> {
  if (!value) return false;
  const expected = await sessionToken();
  // Perbandingan panjang tetap sederhana; nilai sama panjang (hex 64 char).
  if (value.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < value.length; i++) {
    diff |= value.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Apakah request saat ini datang dari pemilik (sudah login)?
 * Dipakai di Server Component & Server Action untuk membatasi sunting/hapus.
 */
export async function isOwner(): Promise<boolean> {
  const jar = await cookies();
  return isValidSession(jar.get(SESSION_COOKIE)?.value);
}

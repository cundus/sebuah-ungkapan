/**
 * Sumber tunggal untuk identitas situs & URL kanonik.
 * URL diambil dari NEXT_PUBLIC_SITE_URL; kalau kosong, jatuh ke domain
 * produksi Vercel, lalu ke preview URL, lalu localhost saat dev.
 */
const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
  "http://localhost:3000";

export const siteUrl = rawUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "Sebuah Ungkapan",
  title: "Sebuah Ungkapan",
  description:
    "Microblog pribadi berisi catatan dan pemikiran singkat ala Twitter/Threads — ditulis apa adanya, sedikit demi sedikit.",
  locale: "id_ID",
  language: "id-ID",
  author: "cundus",
} as const;

import { truncates } from "bcryptjs";

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const isUrlOrPath = (v: string) => v.startsWith("/") || /^https?:\/\//.test(v);
// Gambar hasil upload dari browser (base64). Batas 450.000 karakter ~ file 300 KB.
const isUploadedImage = (v: string) =>
  v.length <= 450_000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
const isImage = (v: string) => isUrlOrPath(v) || isUploadedImage(v);

export type HeroInput = { title: string; subtitle: string; imageUrl: string };

export function parseHero(b: Partial<Record<keyof HeroInput, unknown>>): HeroInput | string {
  const data: HeroInput = { title: text(b.title), subtitle: text(b.subtitle), imageUrl: text(b.imageUrl) };
  if (!data.title) return "Judul slide wajib diisi.";
  if (!isImage(data.imageUrl)) return "Gambar belum dipilih atau formatnya tidak valid.";
  return data;
}

export type AboutInput = {
  title: string; heading: string; paragraph: string; quote: string; image: string;
  feature1Title: string; feature1Text: string; feature2Title: string; feature2Text: string;
};

export function parseAbout(b: Partial<Record<keyof AboutInput, unknown>>): AboutInput | string {
  const data: AboutInput = {
    title: text(b.title), heading: text(b.heading), paragraph: text(b.paragraph),
    quote: text(b.quote), image: text(b.image),
    feature1Title: text(b.feature1Title), feature1Text: text(b.feature1Text),
    feature2Title: text(b.feature2Title), feature2Text: text(b.feature2Text),
  };
  if (!data.title || !data.heading || !data.paragraph) return "Judul, sub-judul, dan paragraf wajib diisi.";
  if (!isImage(data.image)) return "Gambar belum dipilih atau formatnya tidak valid.";
  return data;
}

export function parseMemory(body: Partial<Record<"nama" | "rating" | "cerita", unknown>> | null) {
  const nama = body?.nama ?? "";
  const cerita = typeof body?.cerita === "string" ? body.cerita.trim() : "";
  const rating = body?.rating;
  if (typeof nama !== "string" || nama.trim().length > 100) return "Nama maksimal 100 karakter.";
  if (!cerita || cerita.length > 1000) return "Isi cerita dalam 1 sampai 1000 karakter.";
  if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return "Pilih rating 1 sampai 5.";
  }
  return { nama: nama.trim() || "Anonim", cerita, rating };
}

export function parseCredentials(body: Partial<{ username: unknown; password: unknown }> | null) {
  const username = text(body?.username).toLowerCase();
  const password = typeof body?.password === "string" ? body.password : "";
  if (!username || username.length > 100 || !password || truncates(password)) {
    return "Isi username (maksimal 100 karakter) dan password (maksimal 72 byte).";
  }
  return { username, password };
}
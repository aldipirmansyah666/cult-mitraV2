import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";
import type { RegistrationFormData } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function waLink(message: string, number?: string) {
  const target = number ?? siteConfig.whatsapp.number;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function isValidIndonesianPhone(v: string) {
  const s = v.replace(/[\s\-().]/g, "");
  // 08xx (10-14 digit), 628xx, +628xx
  return /^(?:\+?62|0)8\d{7,12}$/.test(s);
}

export function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

/** Data dasar pendaftaran — tanpa PII. Hanya 5 field. */
export interface RegistrationData {
  namaLoket: string;
  pemilik: string;
  kota: string;
  jenisUsaha: string;
  noWhatsapp: string;
}

/** Pesan WhatsApp pendaftaran yang rapi & profesional (tanpa data sensitif). */
export function formatRegistrationMessage(data: RegistrationData): string {
  const lines = [
    `Halo Admin ${siteConfig.name}, saya ingin DAFTAR MITRA SBPAYS.`,
    ``,
    `*Data Pendaftaran Awal:*`,
    `• Nama Loket / Toko : ${data.namaLoket}`,
    `• Nama Pemilik       : ${data.pemilik}`,
    `• Kota / Kabupaten   : ${data.kota}`,
    `• Jenis Usaha        : ${data.jenisUsaha}`,
    `• No. WhatsApp       : ${data.noWhatsapp}`,
    ``,
    `Mohon info langkah selanjutnya & cara top up deposit ${siteConfig.minDeposit}. Terima kasih.`,
  ];
  return lines.join("\n");
}

export function generateRegistrationWhatsAppUrl(data: RegistrationData) {
  return waLink(formatRegistrationMessage(data), siteConfig.whatsapp.number);
}

/** @deprecated Gunakan RegistrationData (5 field dasar, tanpa PII). */
export type LegacyRegistrationFormData = RegistrationFormData;

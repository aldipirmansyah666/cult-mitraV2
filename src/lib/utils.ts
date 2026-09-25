import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RegistrationFormData } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function waLink(message: string, number?: string) {
  // Single source of truth untuk nomor WA — di-resolve lazy agar
  // tidak ada circular import config <-> lib.
  const target = number ?? "6285173231909";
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
  // 08xx (10-14 digit), 628xx, +628xx, 628xx
  return /^(?:\+?62|0)8\d{7,12}$/.test(s);
}

export function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function generateRegistrationWhatsAppUrl(data: RegistrationFormData) {
  // KEAMANAN PII: NIK/KTP, alamat lengkap, email, dan data rekening
  // TIDAK PERNAH dikirim via URL WhatsApp (plaintext, tersimpan di
  // history browser / server log / riwayat chat).
  // Hanya data dasar yang dikirim; sisanya diverifikasi offline oleh Admin.
  const aplikasiLabel =
    data.aplikasi === "pc_android" ? "PC & Android" : data.aplikasi || "-";
  const lines = [
    `Halo Admin Cult Mitra, saya ingin DAFTAR MITRA SBPAYS`,
    ``,
    `Nama Loket: ${data.namaLoket}`,
    `Pemilik: ${data.pemilik}`,
    `Kota: ${data.kota}`,
    `Jenis Usaha: ${data.jenisUsaha}`,
    `No HP/WA: ${data.noHandphone}`,
    `Aplikasi: ${aplikasiLabel}`,
    ``,
    `Mohon info verifikasi & cara top up deposit Rp10.000. Terima kasih.`,
    `(Data sensitif seperti NIK/KTP & rekening TIDAK saya kirim via chat — siap saya tunjukkan saat verifikasi resmi.)`,
  ];
  return waLink(lines.join("\n"), "6285173231909");
}

"use client";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { waLink } from "@/lib/utils";
export default function FloatingWhatsApp() {
  return (
    <a href={waLink(siteConfig.whatsapp.defaultMessage, siteConfig.whatsapp.number)} target="_blank" rel="noopener noreferrer"
      aria-label="Chat WhatsApp Admin Cult Mitra"
      className="fixed bottom-4 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:scale-105 transition">
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}

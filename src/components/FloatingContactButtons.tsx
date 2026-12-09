"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";

interface FloatingContactButtonsProps {
  enableCall: boolean;
  enableWhatsapp: boolean;
  phone?: string | null;
  whatsappNumber?: string | null;
  businessName: string;
}

export function FloatingContactButtons({
  enableCall,
  enableWhatsapp,
  phone,
  whatsappNumber,
  businessName,
}: FloatingContactButtonsProps) {
  if (!enableCall && !enableWhatsapp) return null;

  const cleanPhone = phone?.replace(/[^\d+]/g, "") || "";
  const cleanWhatsapp = (whatsappNumber || phone || "").replace(/[^\d]/g, "");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {enableWhatsapp && cleanWhatsapp && (
        <a
          href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
            `Hello ${businessName}, I found your business portfolio on BizFolio and would like to inquire.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-white shadow-lg shadow-emerald-900/25 transition-all hover:scale-105 hover:bg-emerald-700"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-sm font-semibold pr-1">WhatsApp</span>
        </a>
      )}

      {enableCall && cleanPhone && (
        <a
          href={`tel:${cleanPhone}`}
          aria-label="Call Business"
          className="group flex items-center gap-2.5 rounded-full bg-[#122048] px-4 py-3 text-white shadow-lg shadow-slate-900/30 transition-all hover:scale-105 hover:bg-[#192B5B]"
        >
          <Phone className="h-5 w-5" />
          <span className="text-sm font-semibold pr-1">Call Now</span>
        </a>
      )}
    </div>
  );
}

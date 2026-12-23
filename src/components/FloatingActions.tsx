"use client";

import { Phone, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <a
        href={SITE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp us"
        className="w-12 h-12 rounded-full bg-teal text-white shadow-lg shadow-navy/20 flex items-center justify-center hover:scale-105 hover:bg-[#175549] transition-all"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
      <a
        href={`tel:+91${SITE_INFO.primaryPhone}`}
        aria-label={`Call ${SITE_INFO.primaryPhone}`}
        title={`Call ${SITE_INFO.primaryPhone}`}
        className="w-12 h-12 rounded-full bg-gold text-navy-deep shadow-lg shadow-navy/20 flex items-center justify-center hover:scale-105 hover:bg-gold-light transition-all"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}

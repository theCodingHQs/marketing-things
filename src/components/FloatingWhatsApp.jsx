import React from "react";
import { AGENCY_INFO } from "../data/agencyData";
import { WhatsAppIcon } from "./icons/ColorIcons";

export default function FloatingWhatsApp() {
  return (
    <a
      href={AGENCY_INFO.contacts.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shadow-lg shadow-brand-600/30 transition-colors"
      aria-label="Chat on WhatsApp"
    >
      {/* Label appears on hover/focus only, so it never covers page content */}
      <span className="hidden sm:block pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-xl border border-brand-600/40 bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 shadow-lg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat with Marketing Things Strategist
      </span>
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
}

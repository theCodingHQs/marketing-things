import React, { useState, useEffect } from "react";
import { AGENCY_INFO } from "../data/agencyData";
import { Menu, X, Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons/ColorIcons";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-white border-b border-brand-600/20 py-2 shadow-md"
          : "bg-white py-3 border-b border-ink-200"
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Marketing Things"
              width="1000"
              height="355"
              className="h-11 sm:h-14 w-auto object-contain hover:scale-105 transition-transform duration-200"
            />
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-6 ml-auto mr-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="py-3 text-base font-bold uppercase text-ink-900 hover:text-brand-600 transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={AGENCY_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={AGENCY_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex items-center justify-center bg-brand-600 text-white rounded-lg"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center bg-white border border-brand-600/30 text-ink-900 rounded-lg"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-600/30 px-5 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-2.5 pt-2 pb-4 border-b border-ink-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold uppercase text-ink-900 hover:text-brand-600 py-2"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={`tel:${AGENCY_INFO.contacts.phone}`}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-white border border-brand-600/30 text-brand-600 font-bold text-base rounded-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {AGENCY_INFO.contacts.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

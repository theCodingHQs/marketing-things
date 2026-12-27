import React from "react";
import { SERVICES } from "../data/agencyData";
import { ArrowUpRight, Check } from "lucide-react";
import {
  MetaAdsColorServiceIcon,
  GoogleAdsColorServiceIcon,
  WebDevColorServiceIcon,
  VideoEditingColorServiceIcon,
} from "./icons/ColorIcons";

const SERVICE_ICON_MAP = {
  "meta-ads": MetaAdsColorServiceIcon,
  "google-ads": GoogleAdsColorServiceIcon,
  "website-development": WebDevColorServiceIcon,
  "video-editing": VideoEditingColorServiceIcon,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section
      id="services"
      className="scroll-mt-16 pt-12 pb-12 sm:pt-16 px-4 sm:px-6 lg:px-8 w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-ink-200 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[3px] bg-brand-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-brand-600">
                Growth Capabilities
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold uppercase text-ink-900 tracking-tight">
              Our{" "}
              <span className="text-brand-600">Services &gt;&gt;&gt;</span>
            </h2>
          </div>
          <p className="text-ink-700 text-base max-w-md leading-relaxed">
            Disciplined core services engineered to generate qualified
            demand, build digital authority, and extract maximum ROI from every
            marketing dollar.
          </p>
        </div>

        {/* Services Grid - small cards 2 per row on phones, full cards on tablet (1 column) and desktop (2 columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-7">
          {SERVICES.map((service, index) => {
            const indexFormatted = String(index + 1).padStart(2, "0");
            const IconComponent =
              SERVICE_ICON_MAP[service.id] || MetaAdsColorServiceIcon;

            return (
              <React.Fragment key={service.id}>
              {/* Phones: compact card, the whole card is tappable */}
              <article className="sm:hidden relative bg-white border border-ink-200 active:border-brand-600 rounded-xl p-3 flex flex-col shadow-sm transition-colors">
                <div className="w-11 h-11 rounded-xl bg-white border border-ink-200 flex items-center justify-center mb-3">
                  <IconComponent className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold text-brand-600 mb-1">
                  // {indexFormatted}
                </div>
                <h3 className="text-[13px] font-extrabold uppercase text-ink-900 leading-tight mb-1">
                  {service.title}
                </h3>
                <div className="text-xs font-semibold text-brand-600 leading-snug mb-2">
                  {service.subtitle}
                </div>
                <p className="text-xs text-ink-700 leading-relaxed line-clamp-4 mb-3">
                  {service.summary}
                </p>
                <button
                  onClick={() => onSelectService(service.title)}
                  aria-label={`Get ${service.title} plan on WhatsApp`}
                  className="mt-auto pt-2.5 border-t border-ink-200 flex items-center justify-between text-xs font-bold uppercase text-brand-600 after:absolute after:inset-0"
                >
                  <span>Get Plan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </article>

              {/* Tablet and desktop: full card */}
              <article
                className="hidden sm:flex bg-white border border-ink-200 hover:border-brand-600/60 rounded-2xl p-5 sm:p-7 flex-col transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="flex items-start justify-between gap-4 mb-5 pb-5 border-b border-ink-200">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="text-sm font-bold text-brand-600">
                        // {indexFormatted}
                      </span>
                      <span className="text-xs font-semibold text-brand-700 px-2.5 py-1 rounded-md bg-brand-50 border border-brand-100">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-ink-900 group-hover:text-brand-600 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <div className="text-sm sm:text-base text-brand-600 font-semibold mt-1 leading-snug">
                      {service.subtitle}
                    </div>
                  </div>
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-white border border-ink-200 group-hover:border-brand-600/60 flex items-center justify-center shrink-0 transition-colors">
                    <IconComponent className="w-10 h-10 sm:w-14 sm:h-14" />
                  </div>
                </div>

                <p className="text-base text-ink-700 leading-relaxed mb-5">
                  {service.summary}
                </p>

                <div className="mb-6">
                  <div className="text-sm font-bold text-ink-900 mb-3">
                    Deliverables:
                  </div>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-snug text-ink-700"
                      >
                        <Check className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-5 border-t border-ink-200">
                  <p className="text-sm text-ink-700 leading-snug mb-4">
                    <span className="text-ink-900 font-bold">Target: </span>
                    {service.idealFor}
                  </p>
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-white hover:bg-brand-600 text-brand-600 hover:text-white border-2 border-brand-600 text-sm font-bold uppercase tracking-wide transition-colors duration-150"
                  >
                    <span>Request {service.title} Plan</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </article>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

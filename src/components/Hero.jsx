import React from "react";
import { AGENCY_INFO } from "../data/agencyData";
import { CheckCircle } from "lucide-react";
import {
  MetaAdsColorServiceIcon,
  WebDevColorServiceIcon,
  VideoEditingColorServiceIcon,
  WhatsAppIcon,
} from "./icons/ColorIcons";

const PERFORMANCE_ROWS = [
  {
    title: "Meta Paid Acquisition",
    detail: "Conversion API • Micro-Cohort Scaling",
    metric: "4.8x ROAS",
    Icon: MetaAdsColorServiceIcon,
  },
  {
    title: "High-Conversion Web Systems",
    detail: "< 1.2s Load Speed • Lead Form Funnels",
    metric: "+64% CVR",
    Icon: WebDevColorServiceIcon,
  },
  {
    title: "Direct-Response Creative",
    detail: "Short-Form Hooks • High Retention Video",
    metric: "-43% CAC",
    Icon: VideoEditingColorServiceIcon,
  },
];

const PRINCIPLES = [
  "100% Attribution Transparency — No vanity impressions",
  "Founder-led communication via dedicated WhatsApp channel",
];

const MARQUEE_ITEMS = [
  "Meta Ads",
  "Google Ads",
  "Website Development",
  "Landing Page Architecture",
  "High-Retention Video Editing",
  "ROI-Focused Campaigns",
  "Growth Isn't Luck. It's Strategy.",
];

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 overflow-hidden w-full">
      {/* Background Subtle Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(to right, #E50914 1px, transparent 1px), linear-gradient(to bottom, #E50914 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <span className="w-8 h-[3px] bg-brand-600 shrink-0" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-brand-600">
                Performance Digital Marketing Agency
              </span>
            </div>

            <h1 className="text-[min(8.6vw,2.75rem)] sm:text-5xl xl:text-6xl font-extrabold uppercase text-ink-900 tracking-tight leading-[1.08] mb-6">
              Growth Isn't Luck. <br />
              <span className="text-brand-600">It's Strategy.</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-700 max-w-xl leading-relaxed mb-8">
              We specialize in generating quality leads, increasing brand
              visibility, and delivering measurable business growth with an
              uncompromising focus on ROI.
              <span className="text-ink-900 font-semibold">
                {" "}
                Direct response. High-conversion web assets. Zero fluff.
              </span>
            </p>

            <a
              href={AGENCY_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white text-base font-bold uppercase tracking-wide rounded-xl transition-colors"
            >
              <WhatsAppIcon className="w-6 h-6" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: Live Performance Board */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-white border border-brand-600/30 rounded-2xl p-4 sm:p-7 shadow-xl shadow-brand-600/10 w-full">
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-ink-200 mb-5 gap-x-3 gap-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-brand-600 rounded-full shrink-0" />
                  <span className="text-sm font-bold text-ink-900 uppercase">
                    Live Performance System
                  </span>
                </div>
                <span className="text-xs font-semibold text-brand-600">
                  MARKETING THINGS // V4.2
                </span>
              </div>

              <div className="space-y-3.5 mb-6">
                {PERFORMANCE_ROWS.map(({ title, detail, metric, Icon }) => (
                  <div
                    key={title}
                    className="p-3 sm:p-4 bg-brand-50 border border-brand-100 rounded-xl flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-lg bg-white border border-ink-200 flex items-center justify-center shrink-0">
                      <Icon className="w-9 h-9" />
                    </div>
                    {/* Metric drops under the text on phones so nothing gets squeezed */}
                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-ink-900 uppercase leading-snug">
                          {title}
                        </div>
                        <div className="text-[13px] text-ink-700 mt-0.5 leading-snug">
                          {detail}
                        </div>
                      </div>
                      <span className="self-start sm:self-center text-sm font-bold text-white bg-brand-600 px-2.5 py-1 rounded-md shrink-0 whitespace-nowrap">
                        {metric}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-ink-200 space-y-2.5">
                {PRINCIPLES.map((text) => (
                  <div key={text} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-ink-700 leading-snug">{text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-3 border-t border-ink-200 flex items-center justify-between gap-3">
                <span className="text-sm text-ink-700">Direct Inquiries:</span>
                <a
                  href={`tel:${AGENCY_INFO.contacts.phone}`}
                  className="py-2.5 text-base font-bold text-brand-600 hover:text-brand-700 whitespace-nowrap"
                >
                  {AGENCY_INFO.contacts.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling strip: two identical halves, moved by exactly one half for a seamless loop */}
      <div className="relative bg-brand-600 py-4 overflow-hidden select-none">
        <div className="flex w-max whitespace-nowrap animate-marquee motion-reduce:animate-none">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0" aria-hidden={half === 1}>
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                <span
                  key={i}
                  className="flex items-center text-sm font-bold uppercase tracking-wider text-white"
                >
                  {item}
                  <span className="mx-6 text-white/60" aria-hidden="true">
                    ///
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

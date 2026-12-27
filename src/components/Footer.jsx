import React from "react";

const FOOTER_SERVICES = [
  "Meta Ads",
  "Google Ads",
  "Video Editing",
  "Website Development",
];

export default function Footer() {
  return (
    // Extra bottom padding keeps the text clear of the floating WhatsApp button
    <footer className="bg-brand-50 border-t-4 border-brand-600 px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pb-14">
      <div className="max-w-3xl mx-auto text-center">
        <img
          src="/logo.png"
          alt="Marketing Things"
          width="1000"
          height="355"
          className="h-16 sm:h-20 w-auto object-contain mx-auto mb-6"
        />
        <p className="text-base text-ink-700 leading-relaxed">
          Marketing Things is a results-driven digital marketing agency built to
          help businesses succeed online. We don't just run ads — we understand
          your business, target the right audience, and measure the ROI of every
          rupee spent.
        </p>
        <p className="mt-6 text-lg sm:text-xl font-extrabold text-ink-900">
          Marketing Things —{" "}
          <span className="text-brand-700 whitespace-nowrap">Your Growth Partner.</span>
        </p>
        {/* One line on larger screens, two tidy rows of two on phones */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-y-1 text-base font-semibold text-ink-900">
          {FOOTER_SERVICES.map((service, i) => (
            <React.Fragment key={service}>
              {i === 2 && <span className="basis-full sm:hidden" />}
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`mx-2.5 text-brand-700 ${i === 2 ? "hidden sm:inline" : ""}`}
                >
                  |
                </span>
              )}
              <span>{service}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
}

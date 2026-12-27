import React from 'react';

// ---------------------------------------------------------------------------
// COLORFUL VECTOR ICONS (Vibrant, multi-colored, modern vector illustrations)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// CORE SERVICES COLORFUL VECTOR ICONS (Engineered specifically per title)
// ---------------------------------------------------------------------------

// 1. Meta Ads (Infinite loop + conversion target in vibrant Meta gradient)
export function MetaAdsColorServiceIcon({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="metaGrad" x1="6" y1="18" x2="58" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E50914" />
          <stop offset="0.5" stopColor="#E50914" />
          <stop offset="1" stopColor="#9B0610" />
        </linearGradient>
        <linearGradient id="targetGrad" x1="24" y1="24" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E50914" />
          <stop offset="1" stopColor="#E50914" />
        </linearGradient>
      </defs>
      {/* Outer Glow Circle */}
      <circle cx="32" cy="32" r="28" fill="#E50914" fillOpacity="0.08" stroke="#E50914" strokeOpacity="0.2" strokeWidth="1.5" />
      {/* Meta Infinity Wave */}
      <path
        d="M20 22C14 22 10 26 10 32C10 38 14 42 20 42C26 42 30 35 32 32C34 29 38 22 44 22C50 22 54 26 54 32C54 38 50 42 44 42C38 42 34 35 32 32C30 29 26 22 20 22Z"
        stroke="url(#metaGrad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central Growth Target Bullseye */}
      <circle cx="32" cy="32" r="6" fill="#FFFFFF" stroke="url(#targetGrad)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="2.5" fill="#E50914" />
    </svg>
  );
}

// 2. Google Ads (Official Google Ads emblem: Yellow & Blue diagonal pills with Green disc)
export function GoogleAdsColorServiceIcon({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Yellow Diagonal Pill */}
      <path
        d="M5.888 166.405L90.88 20.9c10.796 6.356 65.236 36.484 74.028 42.213L79.916 208.627C70.62 220.907-5.888 185.04 5.888 166.396v.009z"
        fill="#FBBC04"
      />
      {/* Blue Diagonal Pill */}
      <path
        d="M250.084 166.402L165.092 20.906C153.21 1.132 127.62-6.054 106.6 5.625c-21.018 11.679-27.418 36.837-15.536 57.494L176.056 208.633c11.882 19.765 37.473 26.95 58.492 15.272 20.1-11.679 27.418-37.73 15.536-57.486v-.017z"
        fill="#4285F4"
      />
      {/* Green Apex Disc */}
      <ellipse cx="42.664" cy="187.924" rx="42.664" ry="41.604" fill="#34A853" />
    </svg>
  );
}

// 3. Website Development (Multi-device code window with syntax tags and responsive layout)
export function WebDevColorServiceIcon({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="screenGrad" x1="10" y1="12" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E50914" />
          <stop offset="1" stopColor="#9B0610" />
        </linearGradient>
      </defs>
      {/* Browser Screen Frame */}
      <rect x="8" y="12" width="48" height="38" rx="5" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="2" />
      {/* Window Topbar */}
      <path d="M8 17C8 14.2386 10.2386 12 13 12H51C53.7614 12 56 14.2386 56 17V20H8V17Z" fill="#E50914" />
      <circle cx="14" cy="16" r="2" fill="#FFFFFF" />
      <circle cx="20" cy="16" r="2" fill="#FFFFFF" />
      <circle cx="26" cy="16" r="2" fill="#FFFFFF" />
      {/* Code Brackets </> */}
      <path d="M22 28L16 34L22 40" stroke="#E50914" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 28L48 34L42 40" stroke="#E50914" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 26L30 42" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
      {/* Stand Base */}
      <path d="M26 50H38V54H26V50Z" fill="#1A1A1A" />
      <rect x="20" y="54" width="24" height="2.5" rx="1.2" fill="#1A1A1A" />
    </svg>
  );
}

// 4. Video Editing (Cinematic film clapperboard + play button & golden soundwaves)
export function VideoEditingColorServiceIcon({ className = "w-10 h-10" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="clapGrad" x1="10" y1="16" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E50914" />
          <stop offset="1" stopColor="#E50914" />
        </linearGradient>
      </defs>
      {/* Clapperboard Body */}
      <rect x="10" y="24" width="44" height="28" rx="4" fill="#FFFFFF" stroke="url(#clapGrad)" strokeWidth="2" />
      {/* Top Clapper Sticks with Diagonal Stripes */}
      <path d="M10 24L12 16H52L54 24H10Z" fill="#1A1A1A" />
      <path d="M16 16L12 24H18L22 16H16Z" fill="#E50914" />
      <path d="M28 16L24 24H30L34 16H28Z" fill="#E50914" />
      <path d="M40 16L36 24H42L46 16H40Z" fill="#E50914" />
      {/* Play Button Triangle */}
      <circle cx="32" cy="38" r="9" fill="#E50914" />
      <polygon points="30,33 37,38 30,43" fill="#FFFFFF" />
      {/* Floating Audio Waveform Bars */}
      <line x1="45" y1="34" x2="45" y2="42" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      <line x1="48" y1="31" x2="48" y2="45" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
      <line x1="51" y1="35" x2="51" y2="41" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// BRAND ICONS
// ---------------------------------------------------------------------------

// Official WhatsApp Brand Icon (Vector path matching current text color)
export function WhatsAppIcon({ className = "w-5 h-5", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.72 14.82 12.16 15.87C12.74 16.12 13.19 16.27 13.55 16.38C14.13 16.57 14.66 16.54 15.08 16.48C15.55 16.41 16.51 15.9 16.71 15.33C16.92 14.77 16.92 14.29 16.86 14.19C16.8 14.09 16.63 14.03 16.38 13.9C16.13 13.78 14.9 13.17 14.67 13.09C14.45 13.01 14.28 12.97 14.12 13.22C13.96 13.47 13.49 14.03 13.35 14.19C13.21 14.36 13.06 14.38 12.81 14.25C12.56 14.13 11.77 13.87 10.83 13.03C10.1 12.38 9.61 11.58 9.47 11.33C9.33 11.08 9.45 10.95 9.58 10.83C9.69 10.72 9.83 10.54 9.95 10.4C10.08 10.26 10.12 10.16 10.2 10C10.28 9.84 10.24 9.7 10.18 9.58C10.12 9.46 9.63 8.25 9.43 7.76C9.23 7.29 9.03 7.35 8.88 7.34C8.73 7.33 8.56 7.33 8.53 7.33Z" />
    </svg>
  );
}

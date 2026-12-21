export default function Trajectory() {
  return <svg aria-hidden="true" viewBox="0 0 460 230" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[49%] sm:block" preserveAspectRatio="xMaxYMid slice">
    <defs>
      <pattern id="hero-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#bf9aff" strokeOpacity=".14"/></pattern>
      <linearGradient id="hero-grid-fade"><stop stopColor="black"/><stop offset=".8" stopColor="white"/></linearGradient>
      <mask id="hero-mask"><rect width="460" height="230" fill="url(#hero-grid-fade)"/></mask>
      <linearGradient id="hero-line"><stop stopColor="#9162f1" stopOpacity=".1"/><stop offset=".62" stopColor="#b891ff"/><stop offset="1" stopColor="#e8d5ff"/></linearGradient>
      <linearGradient id="hero-fill" x2="0" y2="1"><stop stopColor="#b483ff" stopOpacity=".36"/><stop offset="1" stopColor="#b483ff" stopOpacity="0"/></linearGradient>
      <radialGradient id="hero-glow"><stop stopColor="#a36aff" stopOpacity=".45"/><stop offset="1" stopColor="#a36aff" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="334" cy="105" rx="138" ry="116" fill="url(#hero-glow)"/>
    <rect width="460" height="230" fill="url(#hero-grid)" mask="url(#hero-mask)"/>
    <path d="M36 208C85 208 109 170 149 169S200 184 245 140S299 118 327 92S366 57 405 41V230H36Z" fill="url(#hero-fill)"/>
    <path d="M36 208C85 208 109 170 149 169S200 184 245 140S299 118 327 92S366 57 405 41" fill="none" stroke="url(#hero-line)" strokeWidth="3"/>
    <path d="M85 225C132 212 158 213 195 194S254 190 286 164S350 153 395 118" stroke="#b794ff" strokeOpacity=".45" strokeDasharray="4 6" fill="none"/>
    <g fill="#f2e5ff" stroke="#a979ff" strokeWidth="2"><circle cx="149" cy="169" r="4"/><circle cx="245" cy="140" r="4.5"/><circle cx="327" cy="92" r="4.5"/><circle cx="405" cy="41" r="6"/></g>
    <g fill="none" stroke="#d1adff"><circle cx="405" cy="41" r="12" opacity=".65"/><circle cx="405" cy="41" r="20" opacity=".27"/><path d="M260 64v14m-7-7h14M364 137v12m-6-6h12M188 105v9m-4.5-4.5h9" strokeLinecap="round" opacity=".7"/></g>
    <g fill="#dabfff" opacity=".6"><circle cx="330" cy="37" r="2"/><circle cx="425" cy="119" r="2"/><circle cx="285" cy="178" r="2"/><circle cx="218" cy="46" r="1.6"/></g>
  </svg>
}

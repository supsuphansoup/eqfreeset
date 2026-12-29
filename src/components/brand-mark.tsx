// Same artwork as src/app/icon.svg — keep the two in sync.
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true" focusable="false">
      <rect width="512" height="512" rx="112" fill="#12202a" />
      <path d="M176 120V392M256 120V392M336 120V392" stroke="#7fdcc4" strokeOpacity=".18" strokeWidth="14" strokeLinecap="round" />
      <path d="M100 300C172 300 192 168 256 168S312 316 360 316S396 264 412 256" fill="none" stroke="#7fdcc4" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="256" cy="168" r="38" fill="#eafff8" stroke="#12202a" strokeWidth="14" />
    </svg>
  )
}

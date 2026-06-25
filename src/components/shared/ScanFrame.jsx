/**
 * ScanFrame — the site's signature framing device.
 * Wraps an image with engineering-viewfinder corner brackets and an
 * animated scan line, plus an optional numbered station label.
 * Used throughout the gallery and process sections.
 */
export default function ScanFrame({ children, label, index, className = '' }) {
  return (
    <div className={`relative group ${className}`}>
      {/* corner brackets */}
      <span className="absolute -top-px -left-px h-6 w-6 border-t-2 border-l-2 border-ci-red z-10" />
      <span className="absolute -top-px -right-px h-6 w-6 border-t-2 border-r-2 border-ci-red z-10" />
      <span className="absolute -bottom-px -left-px h-6 w-6 border-b-2 border-l-2 border-ci-red z-10" />
      <span className="absolute -bottom-px -right-px h-6 w-6 border-b-2 border-r-2 border-ci-red z-10" />

      {/* image / content */}
      <div className="relative overflow-hidden bg-ci-steel">
        {children}

        {/* sweeping scan line, on hover for desktop feel */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="scan-sweep absolute left-0 right-0 h-[2px] bg-ci-red/80 shadow-[0_0_12px_rgba(216,30,44,0.8)]" />
        </div>
      </div>

      {(label || index) && (
        <div className="mt-3 flex items-baseline gap-2 font-mono text-xs text-ci-graphite">
          {index && <span className="text-ci-red">/{index}</span>}
          {label && <span className="uppercase tracking-wider">{label}</span>}
        </div>
      )}
    </div>
  );
}

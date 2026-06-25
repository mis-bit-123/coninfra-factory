/**
 * Reusable section header: a small mono "eyebrow" label (like a
 * blueprint annotation) above a large display headline.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  // 'light' prop is now unused visually — all sections are dark. Kept for API compatibility.
  const textColor = 'text-white';
  const subColor = 'text-ci-graphite';

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ci-red flex items-center gap-2">
          <span className="h-px w-6 bg-ci-red inline-block" />
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display font-bold uppercase leading-[0.95] text-4xl sm:text-5xl md:text-6xl ${textColor}`}>
        {title}
      </h2>
      {description && <p className={`text-base sm:text-lg ${subColor}`}>{description}</p>}
    </div>
  );
}

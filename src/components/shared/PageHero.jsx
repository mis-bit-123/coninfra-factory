import AuroraBackground from './AuroraBackground.jsx';

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative bg-ci-black pt-36 pb-16 sm:pt-44 sm:pb-20 overflow-hidden">
      <AuroraBackground variant="page" grid />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {eyebrow && (
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-ci-red flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-ci-red inline-block" />
            {eyebrow}
          </span>
        )}
        <h1 className="font-display font-extrabold uppercase text-white leading-[0.92] text-5xl sm:text-7xl max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 text-ci-graphite text-base sm:text-lg max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

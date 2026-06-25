import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import GridBackdrop from '../shared/GridBackdrop.jsx';
import { company } from '../../data/siteContent.js';

export default function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#050505' }}>
      <AuroraBackground variant="cta" grid />

      {/* Top and bottom border lines */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.4), transparent)' }} />
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.2), transparent)' }} />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center flex flex-col items-center gap-6">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-ci-red flex items-center gap-3">
          <span className="h-px w-8 bg-ci-red inline-block" />
          Ready to Start
          <span className="h-px w-8 bg-ci-red inline-block" />
        </span>

        <h2
          className="font-display font-extrabold uppercase text-white leading-[0.95] text-4xl sm:text-6xl"
          style={{ textShadow: '0 0 80px rgba(200,16,46,0.25)' }}
        >
          Ready to Build With Us?
        </h2>

        <p className="text-white/60 max-w-xl text-base sm:text-lg leading-relaxed">
          Talk to our team about your project requirements, or book a visit to see the factory floor for yourself.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-ci-red hover:bg-ci-red-dark text-white font-mono text-sm uppercase tracking-wide px-7 py-3.5 transition-all duration-200 hover:shadow-[0_0_28px_rgba(200,16,46,0.5)]"
          >
            Contact Us <FiArrowRight />
          </Link>
          <a
            href={`tel:${company.phones[0].replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white font-mono text-sm uppercase tracking-wide px-7 py-3.5 transition-all duration-200"
            style={{ border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          >
            {company.phones[0]}
          </a>
        </div>
      </div>
    </section>
  );
}

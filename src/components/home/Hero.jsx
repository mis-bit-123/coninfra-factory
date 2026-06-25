import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiPlay } from 'react-icons/fi';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import GridBackdrop from '../shared/GridBackdrop.jsx';
import { company } from '../../data/siteContent.js';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden flex items-center" style={{ background: '#050505' }}>
      {/* Background video, falls back to the poster image if the file isn't added yet */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/work/Site-image-Best-one.jpg"
      >
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* Dark cinematic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#050505]" />

      {/* Aurora glow orbs */}
      <AuroraBackground variant="hero" grid />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-24">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-ci-red flex items-center gap-3 mb-6"
        >
          <span className="h-px w-8 bg-ci-red inline-block" />
          {company.tagline} — Ahmedabad, India
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold uppercase text-white leading-[0.92] text-5xl sm:text-7xl md:text-8xl max-w-4xl"
          style={{ textShadow: '0 0 80px rgba(200,16,46,0.2)' }}
        >
          {company.heroHeadline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 text-white/60 text-base sm:text-lg max-w-xl leading-relaxed"
        >
          {company.heroSub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 bg-ci-red hover:bg-ci-red-dark text-white font-mono text-sm uppercase tracking-wide px-7 py-3.5 transition-all duration-200 hover:shadow-[0_0_24px_rgba(200,16,46,0.5)]"
          >
            View Our Work
          </Link>
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-ci-red text-white/80 hover:text-white font-mono text-sm uppercase tracking-wide px-7 py-3.5 transition-all duration-200 backdrop-blur-sm"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <FiPlay /> Watch Factory Tour
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="font-mono text-[11px] uppercase tracking-widest">Scroll</span>
        <FiArrowDown />
      </motion.div>
    </section>
  );
}

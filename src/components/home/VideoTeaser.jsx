import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlay, FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from '../shared/SectionHeading.jsx';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import { videoItems } from '../../data/galleryData.js';

export default function VideoTeaser() {
  const featured = videoItems[0];
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#060606' }}>
      <AuroraBackground variant="section" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="See It Run"
            title="Factory Walkthrough"
            description={featured.description}
          />
          <Link
            to="/videos"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wide text-white/70 border-b border-ci-red pb-1 hover:text-ci-red transition-colors shrink-0"
          >
            All Videos <FiArrowUpRight />
          </Link>
        </div>

        {/* Video player with cinematic frame */}
        <div
          className="relative aspect-video w-full overflow-hidden"
          style={{
            background: '#000',
            boxShadow: '0 0 60px rgba(200,16,46,0.15), 0 32px 80px rgba(0,0,0,0.6)',
          }}
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={playing}
            poster={featured.poster}
            playsInline
          >
            <source src={featured.src} type="video/mp4" />
          </video>

          {!playing && (
            <button
              onClick={handlePlay}
              aria-label="Play factory walkthrough video"
              className="absolute inset-0 flex items-center justify-center transition-colors duration-200 group"
              style={{ background: 'rgba(0,0,0,0.35)' }}
            >
              {/* Outer ring pulse */}
              <span
                className="absolute h-28 w-28 rounded-full opacity-30 group-hover:opacity-0 transition-opacity duration-300"
                style={{
                  background: 'radial-gradient(circle, rgba(200,16,46,0.4) 0%, transparent 70%)',
                  filter: 'blur(8px)',
                }}
              />
              {/* Play button */}
              <span
                className="relative h-20 w-20 rounded-full flex items-center justify-center text-white text-3xl transition-all duration-200 group-hover:scale-110"
                style={{
                  background: 'rgba(200,16,46,0.9)',
                  boxShadow: '0 0 0 2px rgba(200,16,46,0.3), 0 0 40px rgba(200,16,46,0.4)',
                }}
              >
                <FiPlay style={{ marginLeft: '3px' }} />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

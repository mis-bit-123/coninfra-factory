import { useRef, useState } from 'react';
import { FiPlay } from 'react-icons/fi';

export default function VideoCard({ video }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };

  return (
    <div
      className="flex flex-col gap-4 group"
      style={{
        background: 'rgba(14,14,14,0.8)',
        border: '1px solid rgba(42,42,42,1)',
        borderRadius: '2px',
        transition: 'box-shadow 0.3s, border-color 0.3s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(200,16,46,0.2)';
        e.currentTarget.style.borderColor = 'rgba(200,16,46,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'rgba(42,42,42,1)';
      }}
    >
      {/* Video thumbnail */}
      <div className="relative aspect-video overflow-hidden" style={{ background: '#000' }}>
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls={playing}
          poster={video.poster}
          playsInline
        >
          <source src={video.src} type="video/mp4" />
        </video>

        {!playing && (
          <button
            onClick={handlePlay}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 flex items-center justify-center transition-colors duration-200 group/btn"
            style={{ background: 'rgba(0,0,0,0.4)' }}
          >
            {/* Glow ring */}
            <span
              className="absolute h-24 w-24 rounded-full opacity-25 group-hover/btn:opacity-50 transition-opacity duration-300"
              style={{
                background: 'radial-gradient(circle, rgba(200,16,46,0.6) 0%, transparent 70%)',
                filter: 'blur(6px)',
              }}
            />
            {/* Button */}
            <span
              className="relative h-14 w-14 rounded-full flex items-center justify-center text-white text-xl transition-all duration-200 group-hover/btn:scale-110"
              style={{
                background: 'rgba(200,16,46,0.9)',
                boxShadow: '0 0 0 2px rgba(200,16,46,0.25), 0 0 24px rgba(200,16,46,0.35)',
              }}
            >
              <FiPlay style={{ marginLeft: '2px' }} />
            </span>
          </button>
        )}
      </div>

      {/* Info */}
      <div className="px-5 pb-5">
        <h3 className="font-display text-xl font-bold uppercase text-white">{video.title}</h3>
        <p className="text-sm text-ci-graphite mt-1 leading-relaxed">{video.description}</p>
      </div>
    </div>
  );
}

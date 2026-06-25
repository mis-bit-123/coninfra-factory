import { stats } from '../../data/siteContent.js';
import StatCard from '../shared/StatCard.jsx';
import AuroraBackground from '../shared/AuroraBackground.jsx';

export default function StatsStrip() {
  return (
    <section className="relative overflow-hidden border-y border-ci-red/15" style={{ background: '#0a0a0a' }}>
      <AuroraBackground variant="section" />
      {/* Subtle horizontal divider glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,16,46,0.07) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
}

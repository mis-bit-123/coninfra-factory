import { FiMapPin, FiExternalLink } from 'react-icons/fi';
import { locations } from '../../data/siteContent.js';

export default function LocationCards() {
  return (
    <div className="grid sm:grid-cols-2 gap-px bg-ci-line">
      {locations.map((loc) => (
        <div key={loc.id} className="bg-ci-charcoal p-7 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-ci-red">
            <FiMapPin />
            <span className="font-mono text-xs uppercase tracking-wider">{loc.label}</span>
          </div>
          <p className="text-ci-concrete leading-relaxed">{loc.lines.join(' ')}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapsQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-ci-graphite hover:text-ci-red mt-1"
          >
            Get Directions <FiExternalLink />
          </a>
        </div>
      ))}
    </div>
  );
}

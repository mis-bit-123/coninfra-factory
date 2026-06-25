import ScanFrame from '../shared/ScanFrame.jsx';
import SmartImage from '../shared/SmartImage.jsx';
import { promoter } from '../../data/siteContent.js';

export default function PromoterCard() {
  return (
    <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
      <ScanFrame>
        <SmartImage
          src={promoter.photo}
          alt={promoter.name}
          className="aspect-[3/4] w-full"
          imgClassName="h-full w-full object-cover"
        />
      </ScanFrame>

      <div className="flex flex-col gap-4">
        <div>
          <h3 className="font-display text-3xl font-bold uppercase text-ci-concrete">{promoter.name}</h3>
          <p className="font-mono text-sm uppercase tracking-wide text-ci-red">{promoter.role}</p>
        </div>
        {promoter.bio.map((para, i) => (
          <p key={i} className="text-ci-graphite leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

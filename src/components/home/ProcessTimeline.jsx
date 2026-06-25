import SectionHeading from '../shared/SectionHeading.jsx';
import ScanFrame from '../shared/ScanFrame.jsx';
import RevealImage from '../shared/RevealImage.jsx';
import SmartImage from '../shared/SmartImage.jsx';
import AuroraBackground from '../shared/AuroraBackground.jsx';
import { processStations } from '../../data/siteContent.js';

export default function ProcessTimeline() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" style={{ background: '#0d0d0d' }}>
      <AuroraBackground variant="subtle" grid />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Production Line"
          title="From Steel to Site"
          description="Every machine that leaves our gate passes through the same five stations. Scroll to follow one through the shop floor."
          className="mb-20"
        />

        <div className="flex flex-col gap-24 sm:gap-32">
          {processStations.map((station, i) => {
            const fromSide = i % 2 === 0 ? 'left' : 'right';
            return (
              <div
                key={station.id}
                className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                  i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <RevealImage from={fromSide}>
                  <ScanFrame label={station.title} index={station.id}>
                    <SmartImage
                      src={station.image}
                      alt={station.title}
                      className="aspect-[4/3] w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </ScanFrame>
                </RevealImage>

                <div className="flex flex-col gap-4">
                  <span className="font-display text-7xl sm:text-8xl font-extrabold leading-none select-none"
                    style={{ color: 'rgba(200,16,46,0.18)' }}>
                    {station.id}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white -mt-4">
                    {station.title}
                  </h3>
                  <p className="text-ci-graphite text-base sm:text-lg max-w-md leading-relaxed">
                    {station.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

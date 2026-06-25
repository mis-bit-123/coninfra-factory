import PageHero from '../components/shared/PageHero.jsx';
import PromoterCard from '../components/about/PromoterCard.jsx';
import ValuesGoals from '../components/about/ValuesGoals.jsx';
import CTASection from '../components/home/CTASection.jsx';
import { aboutIntro, company } from '../data/siteContent.js';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Coninfra"
        title="Two Generations, One Standard."
        description="A family-owned manufacturer building India's road construction equipment, one plant at a time."
      />

      <section className="bg-ci-charcoal py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 flex flex-col gap-6">
          {aboutIntro.map((para, i) => (
            <p key={i} className="text-ci-concrete text-lg leading-relaxed">
              {para}
            </p>
          ))}
          <span className="inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-widest text-ci-red border border-ci-red px-4 py-2 mt-2">
            {company.certification}
          </span>
        </div>
      </section>

      <section className="bg-ci-charcoal pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ValuesGoals />
        </div>
      </section>

      <section className="bg-ci-steel py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <span className="font-mono text-xs uppercase tracking-widest text-ci-red mb-10 block">Leadership</span>
          <PromoterCard />
        </div>
      </section>

      <CTASection />
    </>
  );
}

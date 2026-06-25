import { FiCheck } from 'react-icons/fi';
import { values, principles } from '../../data/siteContent.js';

export default function ValuesGoals() {
  return (
    <div className="flex flex-col gap-16">
      <div className="grid md:grid-cols-2 gap-px bg-ci-line">
        <div className="bg-ci-charcoal p-8 sm:p-10 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ci-red">Our Vision</span>
          <p className="text-ci-concrete leading-relaxed">{values.vision}</p>
        </div>
        <div className="bg-ci-charcoal p-8 sm:p-10 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-ci-red">Our Values</span>
          <p className="text-ci-concrete leading-relaxed">{values.values}</p>
        </div>
      </div>

      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-ci-red mb-5 block">Our Goals</span>
        <ul className="grid sm:grid-cols-2 gap-4">
          {values.goals.map((goal) => (
            <li key={goal} className="flex items-start gap-3 text-ci-concrete">
              <FiCheck className="text-ci-red mt-1 shrink-0" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-ci-red mb-5 block">Our Principles</span>
        <div className="grid sm:grid-cols-3 gap-8">
          {principles.map((p) => (
            <div key={p.id} className="flex flex-col gap-2">
              <span className="font-display text-5xl font-extrabold text-ci-line leading-none">{p.id}</span>
              <h4 className="font-display text-xl font-bold uppercase text-ci-concrete -mt-2">{p.title}</h4>
              <p className="text-ci-graphite text-sm leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

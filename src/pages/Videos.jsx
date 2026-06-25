import { FiYoutube } from 'react-icons/fi';
import PageHero from '../components/shared/PageHero.jsx';
import VideoCard from '../components/videos/VideoCard.jsx';
import { videoItems } from '../data/galleryData.js';
import { company } from '../data/siteContent.js';

export default function Videos() {
  return (
    <>
      <PageHero
        eyebrow="Videos"
        title="Watch the Plant Run"
        description="Factory walkthroughs, equipment in action, and on-site installations."
      />

      <section className="bg-ci-charcoal pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
            {videoItems.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          <a
            href={company.social.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-wide text-ci-concrete border border-ci-line hover:border-ci-red px-6 py-3.5 transition-colors"
          >
            <FiYoutube className="text-ci-red text-lg" />
            More on our YouTube channel
          </a>
        </div>
      </section>
    </>
  );
}

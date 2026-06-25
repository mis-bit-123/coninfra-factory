import PageHero from '../components/shared/PageHero.jsx';
import GalleryGrid from '../components/gallery/GalleryGrid.jsx';

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Factory & Work Photos"
        description="Browse photos from our manufacturing units and from project sites across India."
      />
      <section className="bg-ci-charcoal pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}

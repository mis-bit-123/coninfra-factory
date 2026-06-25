import Hero from '../components/home/Hero.jsx';
import StatsStrip from '../components/home/StatsStrip.jsx';
import ProcessTimeline from '../components/home/ProcessTimeline.jsx';
import GalleryPreview from '../components/home/GalleryPreview.jsx';
import VideoTeaser from '../components/home/VideoTeaser.jsx';
import ProductsShowcase from '../components/home/ProductsShowcase.jsx';
import CTASection from '../components/home/CTASection.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ProcessTimeline />
      <GalleryPreview />
      <VideoTeaser />
      <ProductsShowcase />
      <CTASection />
    </>
  );
}

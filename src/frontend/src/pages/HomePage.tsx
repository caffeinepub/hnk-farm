import HeroSection from '../components/home/HeroSection';
import OrchardHouseSection from '../components/home/OrchardHouseSection';
import CollectionPreviewSection from '../components/home/CollectionPreviewSection';
import TimelinePreviewSection from '../components/home/TimelinePreviewSection';
import FoundersSection from '../components/home/FoundersSection';
import DirectCircleSection from '../components/home/DirectCircleSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FinalCtaSection from '../components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <OrchardHouseSection />
      <CollectionPreviewSection />
      <TimelinePreviewSection />
      <FoundersSection />
      <DirectCircleSection />
      <TestimonialsSection />
      <FinalCtaSection />
    </div>
  );
}

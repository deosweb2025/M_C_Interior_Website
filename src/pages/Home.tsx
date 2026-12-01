import Hero from '../components/home/Hero';
import CredentialsBand from '../components/common/CredentialsBand';
import AboutPreview from '../components/home/AboutPreview';
import FeaturedServices from '../components/home/FeaturedServices';
import QuickEstimate from '../components/home/QuickEstimate';
import GalleryPreview from '../components/home/GalleryPreview';
import ContactPreview from '../components/home/ContactPreview';
import { usePageSeo } from '../utils/seo';

export default function Home() {
  usePageSeo({
    title: 'M . C . INTERIOR | Complete Interior Solution — Amta, Howrah',
    description:
      'Complete residential and commercial interior solutions, modular kitchens, false ceilings, bespoke woodwork, and exterior elevations in Amta, Howrah, West Bengal.',
  });

  return (
    <>
      <Hero />
      <CredentialsBand />
      <AboutPreview />
      <FeaturedServices />
      <QuickEstimate />
      <GalleryPreview />
      <ContactPreview />
    </>
  );
}

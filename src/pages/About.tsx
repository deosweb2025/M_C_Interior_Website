import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  DraftingCompass,
  Expand,
  Gem,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import { useLightbox } from '../context/useLightbox';
import { gsap } from '../animations/gsapConfig';
import { useGsapContext } from '../hooks/useGsap';
import Container from '../components/common/Container';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';

export default function About() {
  usePageSeo({
    title: 'About Us | M . C . INTERIOR — Amta, Howrah',
    description:
      'Learn about M . C . INTERIOR at Mallick Market, Kalatala, Amta, Howrah — our complete interior design philosophy, craftsmanship, and turnkey execution.',
  });

  const { openLightbox } = useLightbox();

  const studioGallery = [
    {
      type: 'image' as const,
      src: siteData.about.studioImages.main,
      title: 'Modular Kitchen & Open Dining Architecture',
      category: 'Studio Craft',
    },
    {
      type: 'image' as const,
      src: siteData.about.studioImages.detail,
      title: 'Custom Bedroom, Study & Cove Ceiling Execution',
      category: 'Residential',
    },
    {
      type: 'image' as const,
      src: siteData.about.studioImages.storefront,
      title: 'Luxury Commercial Reception & Fluted Woodwork',
      category: 'Commercial & Salon',
    },
  ];

  const scopeRef = useGsapContext<HTMLDivElement>(() => {
    gsap.from('.about-reveal', {
      y: 22,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.about-values-grid',
        start: 'top 92%',
        once: true,
      },
    });
  }, []);

  return (
    <div ref={scopeRef}>
      <PageHeader
        variant="editorial-split"
        eyebrow={siteData.about.eyebrow}
        title={siteData.about.heading}
        description={siteData.about.intro}
        image={siteData.about.studioImages.main}
        metaLabel={siteData.location.addressLine1 + ', ' + siteData.location.city}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
      />

      {/* Story Section */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            animate={{
              x: [-30, 40, -30],
              opacity: [0.35, 0.65, 0.35],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-24 right-[15%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.08)_0%,transparent_70%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Our Approach"
                title={siteData.about.storyTitle}
              />

              <div className="space-y-4 border-l-2 border-[#B93732]/35 pl-5">
                {siteData.about.storyParagraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base text-[#57514A] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2.5 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition hover:bg-[#962925]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#161212]/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                >
                  <span>Visit Our Studio</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-5">
              <div className="col-span-2 service-card-frame">
                <button
                  type="button"
                  onClick={() => openLightbox(studioGallery, 1)}
                  className="group relative block w-full aspect-[16/10] overflow-hidden rounded-[3px] bg-[#161212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
                >
                  <img
                    src={siteData.about.studioImages.detail}
                    alt="Residential interior by M.C. Interior"
                    className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              </div>

              <div className="col-span-2 service-card-frame">
                <button
                  type="button"
                  onClick={() => openLightbox(studioGallery, 2)}
                  className="group relative block w-full aspect-[16/10] overflow-hidden rounded-[3px] bg-[#161212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
                >
                  <img
                    src={siteData.about.studioImages.storefront}
                    alt="Luxury Commercial Reception & Fluted Woodwork by M.C. Interior"
                    className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-12 text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A53]">
                      Turnkey Craftsmanship
                    </p>
                    <p className="font-display text-lg sm:text-xl font-medium">
                      Luxury Commercial &amp; Fluted Woodwork
                    </p>
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#F5EFEA] border-t border-[#E8DFDA]">
        {/* Animated Fluted Architectural Background & Warm Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.3] bg-[repeating-linear-gradient(90deg,transparent,transparent_48px,rgba(185,55,50,0.035)_48px,rgba(185,55,50,0.035)_49px)]" />
          <motion.div
            animate={{
              x: ['-12%', '18%', '-12%'],
              opacity: [0.35, 0.7, 0.35],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-28 left-[10%] h-[480px] w-[60%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(185,55,50,0.09)_50%,transparent_75%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Why M . C . INTERIOR"
            title="Principles Behind Every Space We Deliver."
            description="Every residential and commercial project is guided by four foundational standards."
            className="mb-12 sm:mb-14"
          />

          <div className="about-values-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteData.about.values.map((item, idx) => {
              const Icon =
                [DraftingCompass, Gem, CheckCircle2, Building2][idx] ||
                DraftingCompass;
              return (
                <div
                  key={item.index}
                  className="about-reveal service-card-frame h-full"
                >
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] bg-gradient-to-b from-[#FAF8F5] to-white p-6 sm:p-7">
                    {/* Subtle icon watermark instead of numbers */}
                    <Icon
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-3 -right-3 h-24 w-24 text-[#B93732]/[0.05] transition-colors duration-300 group-hover:text-[#B93732]/[0.1]"
                    />

                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors duration-300 group-hover:bg-[#B93732] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>

                      <h3 className="mt-6 font-display text-2xl font-medium text-[#161212] group-hover:text-[#B93732] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#6B5F5D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-4 border-t border-[#E8DFDA]">
                      <span className="block h-[2px] w-8 bg-[#B93732] transition-all duration-300 group-hover:w-16" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}

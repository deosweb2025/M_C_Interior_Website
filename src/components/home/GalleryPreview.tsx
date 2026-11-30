import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Expand, Play } from 'lucide-react';
import { useLightbox, type LightboxItem } from '../../context/useLightbox';
import { gsap } from '../../animations/gsapConfig';
import { useGsapContext } from '../../hooks/useGsap';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const BENTO_SPANS = [
  'sm:col-span-2 lg:col-span-6 aspect-[4/3] lg:aspect-[16/10]',
  'sm:col-span-1 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  'sm:col-span-1 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  'sm:col-span-1 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  'sm:col-span-1 lg:col-span-3 aspect-[4/3] lg:aspect-auto lg:h-full',
  'sm:col-span-2 lg:col-span-6 aspect-[4/3] lg:aspect-[16/10]',
];

export default function GalleryPreview() {
  const { openLightbox } = useLightbox();

  const curatedPreview = [
    {
      id: 'home-gal-1',
      type: 'image' as const,
      src: '/images/pic1 (66).jpeg',
      title: 'CNC Jali Partition, Cove Ceiling & TV Console',
      category: 'Residential',
    },
    {
      id: 'home-gal-2',
      type: 'image' as const,
      src: '/images/pic1 (70).jpeg',
      title: 'Backlit 3D Wave Wall & Gold Jali Living Room',
      category: 'Residential',
    },
    {
      id: 'home-gal-3',
      type: 'image' as const,
      src: '/images/pic1 (29).jpeg',
      title: 'Luxury Jewellery Showroom & Illuminated Counters',
      category: 'Commercial & Salon',
    },
    {
      id: 'home-gal-4',
      type: 'image' as const,
      src: '/images/pic1 (26).jpeg',
      title: 'Warm Timber & Pendant-Lit Dining Interior',
      category: 'Commercial & Salon',
    },
    {
      id: 'home-gal-5',
      type: 'image' as const,
      src: '/images/pic1 (18).jpeg',
      title: 'Boutique Salon with Arched Gold Mirrors',
      category: 'Commercial & Salon',
    },
    {
      id: 'home-gal-6',
      type: 'video' as const,
      src: '/videos/videos1 (2).mp4',
      poster: '/images/pic1 (37).jpeg',
      title: 'Commercial & Lighting Execution — Showcase II',
      category: 'Videos',
    },
  ];

  const lightboxItems: LightboxItem[] = curatedPreview.map((item) => ({
    type: item.type,
    src: item.src,
    title: item.title,
    category: item.category,
  }));

  const sectionRef = useGsapContext<HTMLElement>((_, el) => {
    gsap.from('.gallery-preview-tile', {
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 bg-[#161212] text-[#FAF8F5] border-y border-white/10"
    >
      {/* Animated Gallery Exhibition Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: [-40, 50, -40],
            y: [0, 30, 0],
            opacity: [0.35, 0.6, 0.35],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-36 left-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.22)_0%,transparent_70%)] blur-3xl"
        />
        <motion.div
          animate={{
            x: [40, -50, 40],
            y: [0, -25, 0],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-36 right-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(224,90,83,0.16)_0%,rgba(250,248,245,0.05)_45%,transparent_72%)] blur-3xl"
        />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="03 / Portfolio & Walkthroughs"
            title="Selected Interior Spaces & Video Reveals."
            description="Click any photograph or walkthrough video to inspect craftsmanship, lighting, and finishes in full-screen detail."
            light
          />

          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2.5 rounded-sm border border-white/20 bg-white/5 backdrop-blur-md px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] text-[#FAF8F5] hover:bg-[#B93732] hover:border-[#B93732] transition shrink-0"
          >
            <span>Open Full Gallery</span>
            <ArrowRight className="h-4 w-4 text-[#E05A53] group-hover:text-white transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Luxury Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {curatedPreview.map((item, idx) => (
            <div
              key={item.id}
              className={`gallery-preview-tile gallery-dark-frame ${BENTO_SPANS[idx]}`}
            >
              <button
                type="button"
                onClick={() => openLightbox(lightboxItems, idx)}
                className="group relative h-full w-full overflow-hidden rounded-[3px] bg-[#211D1A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A53]"
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0B]/92 via-[#0E0B0B]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Luxury diagonal sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />

                {/* Top Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  {item.type === 'video' ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B93732]/90 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      Video Walkthrough
                    </span>
                  ) : (
                    <span className="rounded-sm bg-black/50 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E05A53]">
                      0{idx + 1}
                    </span>
                  )}

                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#B93732] group-hover:border-[#B93732] group-hover:scale-110">
                    {item.type === 'video' ? (
                      <Play className="h-4 w-4 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E05A53]">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl text-white mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <span className="mt-2.5 block h-[1.5px] w-8 bg-[#B93732] transition-all duration-300 group-hover:w-16" />
                </div>
              </button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

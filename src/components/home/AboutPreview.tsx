import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Expand } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap } from '../../animations/gsapConfig';
import { useGsapContext } from '../../hooks/useGsap';
import { useLightbox } from '../../context/useLightbox';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function AboutPreview() {
  const { openLightbox } = useLightbox();
  const { aboutPreview } = siteData.home;

  const sectionRef = useGsapContext<HTMLElement>((_, el) => {
    gsap.from('.about-stagger', {
      y: 24,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });

    /* Subtle counter-parallax depth on the two layered frames */
    gsap.fromTo(
      '.about-photo-primary',
      { y: 14 },
      {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      }
    );

    gsap.fromTo(
      '.about-photo-secondary',
      { y: -12 },
      {
        y: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      }
    );
  }, []);

  const previewPhotos = [
    {
      type: 'image' as const,
      src: aboutPreview.image,
      title: 'Bespoke Residential Bedroom & Fluted Panelling',
      category: 'Residential',
    },
    {
      type: 'image' as const,
      src: aboutPreview.secondaryImage,
      title: 'Commercial Timber Joinery & Illuminated Display',
      category: 'Commercial & Showrooms',
    },
  ];

  return (
    <section
      id="about-preview"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F5] border-b border-[#E8DFDA]"
    >
      {/* Animated Interior Design Background: Sunlight Louver Beams + Architectural Floor-Plan Linework */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft Warm Sunlight Wash */}
        <motion.div
          animate={{
            x: [-30, 35, -30],
            opacity: [0.45, 0.7, 0.45],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-32 right-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.11)_0%,rgba(245,239,234,0.65)_48%,transparent_72%)] blur-2xl"
        />

        {/* Animated Diagonal Window-Louver Sunlight Rays */}
        <motion.div
          animate={{
            x: [-80, 90, -80],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-24 left-[18%] h-[140%] w-[260px] -rotate-12 bg-gradient-to-r from-transparent via-[#E8DFDA]/55 to-transparent blur-xl"
        />
        <motion.div
          animate={{
            x: [70, -70, 70],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-24 right-[22%] h-[140%] w-[180px] -rotate-12 bg-gradient-to-r from-transparent via-[#B93732]/[0.07] to-transparent blur-xl"
        />

        {/* Animated Architectural Floor-Plan & Door-Swing SVG Linework */}
        <svg
          viewBox="0 0 1200 700"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.14]"
        >
          {/* Architectural Room Framing Lines */}
          <motion.path
            d="M80 90 H520 V340 H80 Z"
            stroke="#B93732"
            strokeWidth="1"
            strokeDasharray="10 6"
            initial={{ pathLength: 0.2, opacity: 0.4 }}
            animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M680 120 H1120 V580 H680 Z"
            stroke="#6B5F5D"
            strokeWidth="1"
            initial={{ pathLength: 0.3, opacity: 0.3 }}
            animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Architectural Door-Swing Arcs */}
          <motion.path
            d="M520 220 A120 120 0 0 1 640 340"
            stroke="#B93732"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: [0, 1, 0], opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="900"
            cy="240"
            r="95"
            stroke="#B93732"
            strokeWidth="0.9"
            strokeDasharray="6 6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '900px 240px' }}
          />
          {/* Proportional Crosshair & Dimension Guides */}
          <motion.line
            x1="0"
            y1="540"
            x2="1200"
            y2="540"
            stroke="#6B5F5D"
            strokeWidth="0.75"
            strokeDasharray="4 8"
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Layered Imagery (Same 12-col layout, elevated framing & parallax) */}
          <div className="about-stagger lg:col-span-6 relative">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              {/* Architectural Offset Frame Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3 -left-3 w-[64%] aspect-[4/5] border border-[#B93732]/30 rounded-sm"
              />

              <button
                type="button"
                onClick={() => openLightbox(previewPhotos, 0)}
                className="about-photo-primary group relative col-span-8 aspect-[4/5] overflow-hidden rounded-sm border border-[#E8DFDA] bg-[#161212] shadow-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
              >
                <img
                  src={aboutPreview.image}
                  alt="Residential interior craftsmanship by M.C. Interior"
                  className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Luxury subtle sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition">
                  <Expand className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => openLightbox(previewPhotos, 1)}
                className="about-photo-secondary group relative col-span-4 aspect-[3/4] overflow-hidden rounded-sm border border-[#E8DFDA] bg-[#161212] shadow-xl text-left mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
              >
                <img
                  src={aboutPreview.secondaryImage}
                  alt="Commercial interior joinery by M.C. Interior"
                  className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            <div className="mt-5 inline-flex items-center gap-3 rounded-sm bg-white/90 backdrop-blur-sm border border-[#E8DFDA] px-4 py-2.5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B93732] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B93732]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#161212]">
                {siteData.company.establishedLocation}
              </span>
            </div>
          </div>

          {/* Right Narrative (Same structure, elevated luxury pillar cards) */}
          <div className="lg:col-span-6 space-y-7">
            <div className="about-stagger">
              <SectionHeading
                eyebrow={aboutPreview.eyebrow}
                title={aboutPreview.heading}
                description={aboutPreview.description}
              />
            </div>

            <div className="about-stagger grid grid-cols-1 gap-3.5 pt-1">
              {aboutPreview.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="group relative flex gap-4 rounded-sm border border-[#E8DFDA] bg-white/80 backdrop-blur-sm p-4 sm:p-5 transition-all duration-300 hover:border-[#B93732]/45 hover:bg-white hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#B93732] scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100 rounded-l-sm"
                  />
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] font-mono text-xs text-[#B93732] font-semibold mt-0.5 transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[#161212]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#6B5F5D] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-stagger pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#161212] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5] shadow-sm transition hover:bg-[#B93732]"
              >
                <span>About Our Studio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

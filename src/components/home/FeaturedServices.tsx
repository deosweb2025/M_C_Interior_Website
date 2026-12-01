import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap } from '../../animations/gsapConfig';
import { useGsapContext } from '../../hooks/useGsap';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const HOME_HIGHLIGHTED_SLUGS = new Set([
  'residential-interiors',
  'false-ceiling-lighting',
  'exterior-facade-cladding',
  'custom-furniture-woodwork',
  'commercial-interiors-showrooms',
]);

export default function FeaturedServices() {
  const highlightedServices = siteData.services.filter((service) =>
    HOME_HIGHLIGHTED_SLUGS.has(service.slug),
  );

  const sectionRef = useGsapContext<HTMLElement>((_, el) => {
    gsap.from('.service-card-item', {
      y: 26,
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
      className="relative overflow-hidden py-20 sm:py-28 bg-[#F5EFEA]"
    >
      {/* Special Animated Fluted-Light & Architectural Silk Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle vertical fluted architectural wall ribs */}
        <div className="absolute inset-0 opacity-[0.35] bg-[repeating-linear-gradient(90deg,transparent,transparent_44px,rgba(185,55,50,0.035)_44px,rgba(185,55,50,0.035)_45px)]" />

        {/* Smooth drifting warm light wave across the fluted wall */}
        <motion.div
          animate={{
            x: ['-15%', '20%', '-15%'],
            opacity: [0.4, 0.75, 0.4],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-32 left-0 h-[560px] w-[70%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(185,55,50,0.08)_48%,transparent_75%)] blur-3xl"
        />

        <motion.div
          animate={{
            x: ['15%', '-20%', '15%'],
            y: [0, -25, 0],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-32 right-0 h-[520px] w-[65%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,90,83,0.11)_0%,rgba(250,248,245,0.6)_50%,transparent_75%)] blur-3xl"
        />
      </div>

      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="02 / Complete Solutions"
            title="Design & Turnkey Execution Across Every Discipline."
            description="Explore our specialized residential, commercial, and architectural interior services crafted for lasting performance."
          />

          <Link
            to="/services"
            className="group inline-flex items-center gap-2.5 rounded-sm border border-[#161212]/15 bg-white/80 backdrop-blur-sm px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] text-[#161212] hover:border-[#B93732] hover:text-[#B93732] transition shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7">
          {highlightedServices.map((service, idx) => (
            <div
              key={service.slug}
              className={`service-card-item service-card-frame ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[3px] bg-[#FAF8F5]"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-[#161212]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  {/* Luxury sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-[#161212]/85 backdrop-blur-md border border-white/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#E05A53]">
                    <span className="h-1 w-1 rounded-full bg-[#E05A53]" />
                    {service.index}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 bg-gradient-to-b from-[#FAF8F5] to-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B93732] mb-1.5">
                      {service.shortTitle}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#161212] group-hover:text-[#B93732] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#6B5F5D] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E8DFDA] flex items-center justify-between text-xs font-mono uppercase tracking-[0.16em] text-[#161212]">
                    <span className="group-hover:text-[#B93732] transition-colors">
                      Explore Service
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F5EFEA] text-[#B93732] transition-all duration-300 group-hover:bg-[#B93732] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

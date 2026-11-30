import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap } from '../../animations/gsapConfig';
import { useGsapContext } from '../../hooks/useGsap';
import Container from '../common/Container';

const SLIDE_DURATION_MS = 3000;

export default function Hero() {
  const slides = siteData.home.hero.slides;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const heroRef = useGsapContext<HTMLElement>(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.6 })
      .from('.hero-title', { y: 28, opacity: 0, duration: 0.75 }, '-=0.35')
      .from('.hero-desc', { y: 20, opacity: 0, duration: 0.65 }, '-=0.45')
      .from('.hero-actions', { y: 18, opacity: 0, duration: 0.6 }, '-=0.4');
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#161212] text-white flex items-center pt-24 pb-20 sm:py-32"
    >
      {/* 3-Image Cinematic Auto-Advancing Background (Every 3 Seconds) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={slides[activeSlide].image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: 'easeInOut' },
              scale: { duration: 3.4, ease: 'easeOut' },
            }}
            className="absolute inset-0"
          >
            <img
              src={slides[activeSlide].image}
              alt={slides[activeSlide].caption}
              className="img-enhanced h-full w-full object-cover brightness-[1.06]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Bright, Balanced Editorial Scrims */}
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#120E0E]/82 via-[#120E0E]/48 to-transparent" />
        <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-[#120E0E]/90 via-[#120E0E]/55 to-[#120E0E]/35" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#120E0E]/50 via-transparent to-[#120E0E]/30" />
      </div>

      <Container className="relative z-20">
        <div className="max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
          <div className="hero-eyebrow flex items-center justify-center sm:justify-start gap-2.5 sm:gap-3 mb-4 sm:mb-5">
            <span className="h-[2px] w-6 sm:w-8 bg-[#B93732] shrink-0" />
            <span className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.22em] text-white drop-shadow-sm">
              {siteData.home.hero.eyebrow}
            </span>
          </div>

          <h1 className="hero-title hero-animated-gradient font-display text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[5rem] font-medium sm:leading-[1.01] tracking-[-0.02em]">
            Spaces Crafted with{' '}
            <span className="italic font-normal">
              Architectural
            </span>{' '}
            Precision.
          </h1>

          <p className="hero-desc mt-4 sm:mt-6 text-base sm:text-lg font-medium text-white leading-relaxed max-w-xl mx-auto sm:mx-0 [text-shadow:0_2px_14px_rgba(0,0,0,0.7)]">
            {siteData.home.hero.description}
          </p>

          <div className="hero-actions mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              to={siteData.home.hero.primaryCta.path}
              className="group inline-flex items-center justify-center gap-3 rounded-sm bg-[#B93732] px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-black/25 transition hover:bg-[#962925]"
            >
              <span>{siteData.home.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to={siteData.home.hero.secondaryCta.path}
              className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-white/35 bg-white/10 backdrop-blur-md px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#161212]"
            >
              <span>{siteData.home.hero.secondaryCta.label}</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

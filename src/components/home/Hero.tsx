import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteData } from '../../data/siteData';
import { gsap } from '../../animations/gsapConfig';
import { useGsapContext } from '../../hooks/useGsap';
import Container from '../common/Container';

export default function Hero() {
  const heroRef = useGsapContext<HTMLElement>(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-badge', { y: 16, opacity: 0, duration: 0.55 })
      .from('.hero-title', { y: 28, opacity: 0, duration: 0.75 }, '-=0.35')
      .from('.hero-desc', { y: 20, opacity: 0, duration: 0.65 }, '-=0.45')
      .from('.hero-actions', { y: 18, opacity: 0, duration: 0.6 }, '-=0.4');
  }, []);

  return (
    <section ref={heroRef} className="pt-[81px] bg-[#FAF8F5]">
      <div className="relative min-h-[calc(100svh-81px)] w-full overflow-hidden bg-[#161212] text-white flex items-center justify-center py-20 sm:py-28">
        {/* Enhanced Cinematic Hero Video Background (Starts cleanly below Navbar) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            src="/videos/videos1 (4).mp4"
            poster="/images/hero-59.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover scale-[1.03] contrast-[1.12] saturate-[1.14] brightness-[0.95]"
          />

          {/* Balanced Centered Editorial Scrim + Cinematic Vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#120E0E]/65 via-[#120E0E]/45 to-[#120E0E]/75" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(12,9,9,0.55)_100%)]" />
        </div>

        <Container className="relative z-20">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          {/* Highlighted "COMPLETE INTERIOR SOLUTION" Heading */}
          <div className="hero-badge mb-4 sm:mb-5 flex items-center justify-center gap-3 sm:gap-4">
            <span className="hidden sm:block h-[1.5px] w-8 bg-gradient-to-r from-transparent to-[#E05A53]" />
            <p className="font-navbar text-lg sm:text-2xl lg:text-[1.75rem] font-normal uppercase tracking-[0.18em] text-[#FAF8F5] [text-shadow:0_2px_18px_rgba(185,55,50,0.45),0_2px_10px_rgba(0,0,0,0.75)]">
              {siteData.company.tagline}
            </p>
            <span className="hidden sm:block h-[1.5px] w-8 bg-gradient-to-l from-transparent to-[#E05A53]" />
          </div>

          <div className="hero-title hero-marquee-group relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_86%,transparent_100%)]">
            <div className="hero-marquee-track items-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              {[0, 1].map((dup) => (
                <h1
                  key={dup}
                  aria-hidden={dup === 1}
                  className="hero-animated-gradient font-navbar text-[2.2rem] leading-[1.15] sm:text-5xl lg:text-[4.25rem] font-normal tracking-[-0.01em] whitespace-nowrap flex items-center"
                >
                  <span>
                    Spaces Crafted with Architectural Precision.
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-7 sm:mx-10 inline-flex items-center gap-2.5 shrink-0"
                  >
                    <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#E05A53]" />
                    <span className="h-2 w-2 rotate-45 bg-[#E05A53] shadow-[0_0_10px_rgba(224,90,83,0.75)]" />
                    <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#E05A53]" />
                  </span>
                </h1>
              ))}
            </div>
          </div>

          <p className="hero-desc mt-5 sm:mt-6 text-base sm:text-lg font-medium text-white leading-relaxed max-w-3xl mx-auto [text-shadow:0_2px_14px_rgba(0,0,0,0.7)]">
            {siteData.home.hero.description}
          </p>

          <div className="hero-actions mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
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
      </div>
    </section>
  );
}

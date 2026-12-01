import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  DraftingCompass,
  Expand,
  Gem,
  KeyRound,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import { useLightbox } from '../context/useLightbox';
import { gsap } from '../animations/gsapConfig';
import { useGsapContext } from '../hooks/useGsap';
import Container from '../components/common/Container';
import CredentialsBand from '../components/common/CredentialsBand';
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

      <CredentialsBand />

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

      {/* Turnkey Projects Editorial / Blog Section */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-white border-t border-[#E8DFDA]">
        <Container className="relative z-10">
          <div className="max-w-3xl mb-10 sm:mb-14">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#B93732] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                <BookOpen className="h-3 w-3" />
                Studio Journal
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B5F5D]">
                Turnkey Execution • 24+ Years Expertise
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.1] text-[#161212]">
              Inside Our Turnkey Interior Process: From Bare Brick to Ready-to-Live Space.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#57514A] leading-relaxed">
              Building or renovating a home, bedroom suite, or commercial showroom often turns stressful when you have to chase separate carpenters, ceiling teams, electricians, and material vendors. Here is how a true turnkey partnership solves that.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Editorial Blog Article Body */}
            <article className="lg:col-span-7 space-y-8 text-[#46403B] leading-relaxed">
              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212]">
                  1. Single-Point Accountability Under One Roof
                </h3>
                <p className="text-base">
                  In a traditional setup, delays happen because one contractor waits on another—the electrician waits for false ceiling framing, and carpentry pauses for wall finishing. With M&#160;.&#160;C&#160;.&#160;INTERIOR’s turnkey model, every stage—civil prep, POP &amp; gypsum ceilings, concealed lighting, bespoke wardrobes, doors, CNC partitions, and exterior ACP elevation—is scheduled and supervised by one dedicated team.
                </p>
              </div>

              <blockquote className="rounded-sm border-l-4 border-[#B93732] bg-[#FAF8F5] px-6 py-5">
                <p className="font-display text-xl sm:text-2xl italic text-[#161212] leading-snug">
                  “A great turnkey project means you hand over an empty structure and walk back into a finished, functional, spotless space—without managing ten different daily vendors.”
                </p>
                <footer className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B93732]">
                  — M . C . INTERIOR Studio Philosophy
                </footer>
              </blockquote>

              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212]">
                  2. Transparent Material &amp; Labour—Or Labour-Only Flexibility
                </h3>
                <p className="text-base">
                  Over 500+ completed projects across Amta, Howrah, and West Bengal, we have learned that every client has different preferences. That is why we offer two clear ways to execute your turnkey build:
                </p>
                <ul className="space-y-2.5 pt-1">
                  <li className="flex items-start gap-2.5 text-sm sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B93732]" />
                    <span>
                      <strong className="text-[#161212]">Complete Material + Labour Turnkey:</strong> We source moisture-resistant plywood, veneers, laminates, branded hardware, lighting profiles, and exterior ACP cladding directly and deliver full installation with transparent specifications.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B93732]" />
                    <span>
                      <strong className="text-[#161212]">Labour-Only Turnkey Execution:</strong> If you prefer purchasing your own materials, our in-house team of skilled carpenters, ceiling artisans, and polishers executes the entire site to architectural precision on a pure labour basis.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212]">
                  3. Built for Long-Term Daily Durability
                </h3>
                <p className="text-base">
                  Whether it is a master bedroom with fluted wall panelling, a high-footfall commercial showroom, or a weather-resistant exterior pergola and facade, every joint, edge-band, and concealed wire is inspected before handover—backed by 24+ years of hands-on site craftsmanship.
                </p>
              </div>
            </article>

            {/* Right Editorial Sidebar: Photo + 4-Stage Roadmap */}
            <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-sm border border-[#E8DFDA] bg-[#FAF8F5] shadow-sm">
                <div className="aspect-[16/10] overflow-hidden bg-[#161212]">
                  <img
                    src="/images/hero-65.jpg"
                    alt="Turnkey luxury residential interior by M.C. Interior"
                    loading="lazy"
                    className="img-enhanced h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-[#B93732] mb-2">
                    <KeyRound className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                      Turnkey Roadmap
                    </span>
                  </div>
                  <h4 className="font-display text-2xl font-medium text-[#161212] mb-4">
                    How We Deliver Every Project
                  </h4>

                  <div className="space-y-3.5">
                    {[
                      {
                        step: '01',
                        title: 'Site Visit & Measurement',
                        desc: 'Detailed on-site inspection, spatial layout, and requirement briefing.',
                      },
                      {
                        step: '02',
                        title: 'Scope & Estimate Clarity',
                        desc: 'Choose Material + Labour or Labour-Only with clear timelines.',
                      },
                      {
                        step: '03',
                        title: 'Skilled Site Execution',
                        desc: 'Coordinated carpentry, false ceiling, lighting, and finishing teams.',
                      },
                      {
                        step: '04',
                        title: 'Quality Check & Handover',
                        desc: 'Hardware alignment, lighting testing, and ready-to-use delivery.',
                      },
                    ].map((phase) => (
                      <div
                        key={phase.step}
                        className="flex items-start gap-3 rounded-sm border border-[#E8DFDA] bg-white p-3.5"
                      >
                        <span className="font-mono text-xs font-bold text-[#B93732] pt-0.5">
                          {phase.step}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#161212]">
                            {phase.title}
                          </p>
                          <p className="text-xs text-[#6B5F5D] mt-0.5">
                            {phase.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="mt-5 group inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition hover:bg-[#962925]"
                  >
                    <span>Book a Turnkey Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </aside>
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

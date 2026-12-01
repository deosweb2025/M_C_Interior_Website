import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Hammer,
  Home,
  KeyRound,
  Layers,
  Lightbulb,
  Phone,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import Container from '../components/common/Container';
import PageHeader from '../components/common/PageHeader';

const SERVICE_ICONS: Record<string, typeof Home> = {
  'residential-interiors': Home,
  'false-ceiling-lighting': Lightbulb,
  'exterior-facade-cladding': Building2,
  'custom-furniture-woodwork': Armchair,
  'commercial-interiors-showrooms': Briefcase,
  'modular-kitchens-dining': UtensilsCrossed,
  'commercial-salon-retail': Store,
};

export default function Services() {
  usePageSeo({
    title: 'Services | M . C . INTERIOR — Complete Interior Solution',
    description:
      'Explore residential interiors, modular kitchens, commercial & salon interiors, false ceilings, bespoke woodwork, and exterior ACP facades by M . C . INTERIOR.',
  });

  return (
    <>
      <PageHeader
        variant="dark-cinematic"
        eyebrow="Our Services"
        title="Complete Interior Solutions, Crafted End to End."
        description="From concept planning and material curation to skilled site execution—explore our core interior and architectural disciplines."
        image="/images/pic1 (29).jpeg"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
      />

      <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F5]">
        {/* Animated Fluted Architectural Background & Warm Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.28] bg-[repeating-linear-gradient(90deg,transparent,transparent_52px,rgba(185,55,50,0.035)_52px,rgba(185,55,50,0.035)_53px)]" />
          <motion.div
            animate={{
              x: [-35, 45, -35],
              opacity: [0.35, 0.65, 0.35],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-20 left-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.08)_0%,transparent_70%)] blur-3xl"
          />
          <motion.div
            animate={{
              x: [35, -35, 35],
              opacity: [0.3, 0.55, 0.3],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-24 right-[8%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(224,90,83,0.08)_0%,rgba(245,239,234,0.6)_48%,transparent_72%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          {/* Flexible Execution Models Banner: Material & Labour + Labour-Only + Turnkey */}
          <div className="mb-14 sm:mb-18 rounded-sm border border-[#E8DFDA] bg-white/90 backdrop-blur-sm p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#E8DFDA]">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="h-[1.5px] w-6 bg-[#B93732]" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B93732]">
                    Flexible Engagement Models
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#161212]">
                  Choose Material & Labour, or Labour-Only Execution.
                </h2>
              </div>
              <p className="text-sm text-[#6B5F5D] max-w-md leading-relaxed">
                With 24+ years of hands-on experience and 500+ completed projects, we adapt to how you prefer to build.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <div className="rounded-sm border border-[#E8DFDA] bg-[#FAF8F5] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#B93732] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Most Popular
                  </span>
                  <Layers className="h-5 w-5 text-[#B93732]" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#161212]">
                  With Material & Labour
                </h3>
                <p className="mt-2 text-sm text-[#57514A] leading-relaxed">
                  Complete supply of moisture-resistant plywood, veneers, laminates, soft-close hardware, POP/gypsum, LED lighting, and ACP panels—paired with skilled site execution.
                </p>
              </div>

              <div className="rounded-sm border border-[#E8DFDA] bg-[#FAF8F5] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#B93732]/35 bg-[#F5EFEA] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#962925]">
                    Only Labour Available
                  </span>
                  <Hammer className="h-5 w-5 text-[#B93732]" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#161212]">
                  Labour-Only Facility
                </h3>
                <p className="mt-2 text-sm text-[#57514A] leading-relaxed">
                  Already purchased your own timber, laminates, tiles, or fittings? Hire our experienced in-house carpenters, false ceiling specialists, electricians, and polishers on a pure labour basis.
                </p>
              </div>

              <div className="rounded-sm border border-[#E8DFDA] bg-[#FAF8F5] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#161212] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FAF8F5]">
                    End-to-End
                  </span>
                  <KeyRound className="h-5 w-5 text-[#B93732]" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#161212]">
                  Complete Turnkey Projects
                </h3>
                <p className="mt-2 text-sm text-[#57514A] leading-relaxed">
                  Single-point accountability for residential homes, showrooms, and commercial spaces—covering layout planning, civil finishing, custom joinery, lighting, and final handover.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {siteData.services.map((service, idx) => {
              const isReversed = idx % 2 === 1;
              const Icon = SERVICE_ICONS[service.slug] || Home;

              return (
                <div key={service.slug} className="service-card-frame">
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[3px] bg-gradient-to-br from-[#FAF8F5] via-white to-[#F5EFEA]/60 p-5 sm:p-8 lg:p-10">
                    {/* Image Side */}
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <Link
                        to={`/services/${service.slug}`}
                        className="group block relative aspect-[16/10] overflow-hidden rounded-sm border border-[#E8DFDA] bg-[#161212] shadow-md"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        {/* Diagonal light-sweep sheen on hover */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        />
                        {/* Discipline Icon Pill (No Numbering) */}
                        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-sm bg-[#161212]/85 backdrop-blur-md border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]">
                          <Icon className="h-3.5 w-3.5 text-[#E05A53]" />
                          <span>{service.shortTitle}</span>
                        </span>
                      </Link>
                    </div>

                    {/* Content Side */}
                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2.5 mb-2">
                          <span className="h-[1.5px] w-6 bg-[#B93732]" />
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B93732]">
                            {service.subtitle}
                          </p>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#161212]">
                          {service.title}
                        </h2>
                      </div>

                      <p className="text-sm sm:text-base text-[#57514A] leading-relaxed">
                        {service.longDescription}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {service.scope.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 rounded-sm border border-[#E8DFDA] bg-white/85 px-3 py-2 text-xs sm:text-sm text-[#1A1515]"
                          >
                            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5EFEA] text-[#B93732]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Key Quality Highlights */}
                      <ul className="space-y-1.5 pt-1 border-t border-[#E8DFDA]/80">
                        {service.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#6B5F5D]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B93732]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Execution Availability Badges */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#B93732]/30 bg-[#F5EFEA] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#962925]">
                          <Layers className="h-3 w-3" />
                          Material & Labour
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#161212]/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#161212]">
                          <Hammer className="h-3 w-3 text-[#B93732]" />
                          Labour-Only Available
                        </span>
                      </div>

                      <div className="pt-3 flex flex-wrap items-center gap-3.5">
                        <Link
                          to={`/services/${service.slug}`}
                          className="group inline-flex items-center gap-2.5 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition hover:bg-[#962925]"
                        >
                          <span>View Service Details</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>

                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 rounded-sm border border-[#161212]/20 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                        >
                          <span>Enquire Now</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Bottom Luxury Consultation Strip */}
          <div className="mt-16 sm:mt-20 gallery-dark-frame">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-[3px] bg-[#161212] p-7 sm:p-10 text-white">
              <div className="max-w-xl">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E05A53]">
                  Custom Turnkey Execution
                </span>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-white">
                  Planning a Complete Home or Commercial Project?
                </h3>
                <p className="mt-2 text-sm text-[#E8DFDA]/80">
                  Speak directly with our team at Mallick Market, Kalatala, Amta for site visits and tailored estimates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={`tel:${siteData.contact.primaryPhone}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#962925]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {siteData.contact.primaryPhone}</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#161212]"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

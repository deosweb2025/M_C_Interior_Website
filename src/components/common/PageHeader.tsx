import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Armchair,
  ArrowUpRight,
  Briefcase,
  Building2,
  ChevronRight,
  Home,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import Container from './Container';
import { siteData } from '../../data/siteData';

export type PageHeaderVariant =
  | 'editorial-split'
  | 'dark-cinematic'
  | 'minimal-archive'
  | 'contact-structured'
  | 'parallax-detail';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderProps {
  variant: PageHeaderVariant;
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  breadcrumbs?: BreadcrumbItem[];
  metaLabel?: string;
}

export default function PageHeader({
  variant,
  eyebrow,
  title,
  description,
  image,
  breadcrumbs,
  metaLabel,
}: PageHeaderProps) {
  const renderBreadcrumbs = (light = false) => {
    if (!breadcrumbs || breadcrumbs.length === 0) return null;
    return (
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol
          className={`flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] ${
            light ? 'text-[#E8DFDA]/85' : 'text-[#6B5F5D]'
          }`}
        >
          {breadcrumbs.map((crumb, idx) => (
            <li key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3 w-3 opacity-60" />}
              {crumb.path ? (
                <Link
                  to={crumb.path}
                  className={`transition-colors ${
                    light ? 'hover:text-[#E05A53]' : 'hover:text-[#B93732]'
                  }`}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className={light ? 'text-[#E05A53]' : 'text-[#B93732]'}>
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  };

  /* 1. ABOUT PAGE: Unified Centered Editorial Showcase Header (Consistent on Laptop & Mobile) */
  if (variant === 'editorial-split') {
    return (
      <header className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 bg-gradient-to-b from-[#F5EFEA] to-[#FAF8F5] border-b border-[#E8DFDA] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(185,55,50,0.08)_0%,transparent_60%)]"
        />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center flex flex-col items-center"
          >
            {renderBreadcrumbs(false)}
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-6 bg-[#B93732]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#B93732]">
                {eyebrow}
              </span>
              <span className="h-[1.5px] w-6 bg-[#B93732]" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.05] tracking-[-0.02em] text-[#161212]">
              {title}
            </h1>
          </motion.div>

          {image && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="relative mx-auto mt-10 sm:mt-12 max-w-5xl"
            >
              {/* Soft Warm Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-lg bg-[radial-gradient(ellipse_at_center,rgba(185,55,50,0.1)_0%,transparent_70%)] blur-2xl"
              />

              {/* Offset Architectural Crimson Hairline Backdrop (Matches Home & Services) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-3.5 left-3.5 -right-3.5 -bottom-3.5 rounded-sm border border-[#B93732]/30"
              />

              {/* Clean Architectural Frame with Animated Tracing Border */}
              <div className="relative service-card-frame shadow-[0_24px_60px_-15px_rgba(22,18,18,0.2)]">
                <div className="group relative aspect-[16/9] max-h-[480px] w-full overflow-hidden rounded-[3px] bg-[#161212]">
                  <img
                    src={image}
                    alt={title}
                    className="img-enhanced h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  {/* Subtle Diagonal Glass Sheen on Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  {metaLabel && (
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-6 sm:right-auto inline-flex items-center gap-3 rounded-sm bg-[#161212]/90 backdrop-blur-md px-4 py-2.5 text-left text-[#FAF8F5] border border-white/15 shadow-xl">
                      <span className="h-2 w-2 rounded-full bg-[#E05A53] animate-pulse shrink-0" />
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#E05A53]">
                          Studio Base
                        </p>
                        <p className="text-xs sm:text-sm font-medium">
                          {metaLabel}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mx-auto mt-8 sm:mt-10 max-w-5xl text-center text-sm sm:text-base text-[#57514A] leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </Container>
      </header>
    );
  }

  /* 2. SERVICES PAGE: Unique Centered Architectural Discipline Showcase Header (Consistent on Laptop & Mobile) */
  if (variant === 'dark-cinematic') {
    const headerSlugs = new Set([
      'residential-interiors',
      'false-ceiling-lighting',
      'exterior-facade-cladding',
      'custom-furniture-woodwork',
      'commercial-interiors-showrooms',
    ]);
    const headerServices = siteData.services.filter((s) =>
      headerSlugs.has(s.slug),
    );
    const serviceIcons: Record<string, typeof Home> = {
      'residential-interiors': Home,
      'false-ceiling-lighting': Lightbulb,
      'exterior-facade-cladding': Building2,
      'custom-furniture-woodwork': Armchair,
      'commercial-interiors-showrooms': Briefcase,
    };

    return (
      <header className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 bg-[#161212] text-[#FAF8F5] overflow-hidden border-b border-white/10">
        {image && (
          <div className="absolute inset-0">
            <motion.img
              src={image}
              alt=""
              aria-hidden="true"
              animate={{ scale: [1.01, 1.06, 1.01] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              className="img-enhanced h-full w-full object-cover brightness-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#120E0E]/78 via-[#120E0E]/58 to-[#120E0E]/88" />
          </div>
        )}

        {/* Animated Crimson Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            animate={{
              x: [-35, 45, -35],
              opacity: [0.3, 0.55, 0.3],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-24 left-[25%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.24)_0%,transparent_70%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center flex flex-col items-center"
          >
            {renderBreadcrumbs(true)}
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-7 bg-[#B93732]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E05A53]">
                {eyebrow}
              </span>
              <span className="h-[1.5px] w-7 bg-[#B93732]" />
            </div>
            <h1 className="hero-animated-gradient font-display text-3xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.04] tracking-[-0.02em]">
              {title}
            </h1>
            {description && (
              <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#E8DFDA]/90 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </motion.div>

          {/* Interactive 5-Discipline Architectural Grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-9 sm:mt-11 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {headerServices.map((s) => {
              const Icon = serviceIcons[s.slug] || Home;
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group relative flex flex-col items-center justify-center gap-2.5 rounded-sm border border-white/15 bg-[#161212]/65 backdrop-blur-md p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#E05A53] hover:bg-[#B93732]/90"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-white/10 text-[#E05A53] transition-colors group-hover:bg-white/20 group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF8F5] leading-snug">
                    {s.shortTitle}
                  </span>
                </Link>
              );
            })}
          </motion.div>
        </Container>
      </header>
    );
  }

  /* 3. GALLERY PAGE: Unique Infinite Architectural Filmstrip Marquee Header */
  if (variant === 'minimal-archive') {
    const marqueeImages = [
      '/images/pic1 (66).jpeg',
      '/images/pic1 (70).jpeg',
      '/images/pic1 (29).jpeg',
      '/images/pic1 (26).jpeg',
      '/images/pic1 (18).jpeg',
      '/images/pic1 (73).jpeg',
      '/images/pic1 (76).jpeg',
      '/images/pic1 (42).jpeg',
    ];

    return (
      <header className="relative pt-28 pb-10 sm:pt-36 sm:pb-12 bg-[#161212] text-[#FAF8F5] border-b border-white/10 overflow-hidden">
        {/* Background Image pic1 (73).jpeg with Slow Ken Burns Motion */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.01, 1.06, 1.01] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/pic1 (73).jpeg"
            alt=""
            className="img-enhanced h-full w-full object-cover brightness-105"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120E0E]/74 via-[#120E0E]/54 to-[#120E0E]/90"
        />

        {/* Subtle Crimson Radial Exhibition Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(185,55,50,0.18)_0%,transparent_60%)]"
        />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-3xl text-center flex flex-col items-center"
          >
            {renderBreadcrumbs(true)}
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-7 bg-[#B93732]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E05A53]">
                {eyebrow}
              </span>
              <span className="h-[1.5px] w-7 bg-[#B93732]" />
            </div>

            <h1 className="hero-animated-gradient font-display text-4xl sm:text-6xl lg:text-[4.35rem] font-medium leading-[1.02] tracking-[-0.02em]">
              {title}
            </h1>

            {description && (
              <p className="mt-4 text-sm sm:text-base text-[#E8DFDA]/85 leading-relaxed max-w-xl">
                {description}
              </p>
            )}

            {metaLabel && (
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E05A53]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B93732] animate-pulse" />
                <span>{metaLabel}</span>
              </div>
            )}
          </motion.div>
        </Container>

        {/* Continuous Horizontal Architectural Exhibition Filmstrip */}
        <div className="relative z-10 mt-10 sm:mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 34,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex w-max gap-4 px-2"
          >
            {[...marqueeImages, ...marqueeImages].map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="w-44 sm:w-56 md:w-64 shrink-0 overflow-hidden rounded-sm border border-white/15 bg-[#211D1A] shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={src}
                    alt={`M.C. Interior portfolio preview ${(i % marqueeImages.length) + 1}`}
                    className="img-enhanced h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </header>
    );
  }

  /* 4. CONTACT PAGE: Unified Architectural Concierge Header with Clear Photo Backdrop & Signal Rings */
  if (variant === 'contact-structured') {
    return (
      <header className="relative pt-28 pb-14 sm:pt-36 sm:pb-18 bg-[#161212] text-white border-b border-white/10 overflow-hidden">
        {/* Clearly Visible Architectural Background Image with Slow Ken Burns Motion */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.01, 1.07, 1.01] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/images/contact-63.jpg"
            alt=""
            className="img-enhanced h-full w-full object-cover brightness-105"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120E0E]/68 via-[#120E0E]/48 to-[#120E0E]/78"
        />

        {/* Animated Concentric Studio Beacon Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ scale: [0.8, 1.45], opacity: [0.45, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeOut' }}
            className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-[#E05A53]/45"
          />
          <motion.div
            animate={{ scale: [0.8, 1.45], opacity: [0.45, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeOut',
              delay: 2.25,
            }}
            className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-[#E05A53]/45"
          />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-3xl text-center flex flex-col items-center"
          >
            {renderBreadcrumbs(true)}
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-6 bg-[#B93732]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E05A53]">
                {eyebrow}
              </span>
              <span className="h-[1.5px] w-6 bg-[#B93732]" />
            </div>
            <h1 className="hero-animated-gradient font-display text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[1.05] tracking-[-0.02em]">
              {title}
            </h1>
            {description && (
              <p className="mt-4 text-sm sm:text-lg text-[#E8DFDA]/95 leading-relaxed max-w-xl">
                {description}
              </p>
            )}
          </motion.div>

          {/* Unified 3-Tile Architectural Quick-Connect Dock */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-10 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="service-card-frame">
              <a
                href={`tel:${siteData.contact.primaryPhone}`}
                className="group flex h-full items-center justify-between gap-3 rounded-[3px] bg-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B5F5D]">
                      Direct Call
                    </p>
                    <p className="text-sm font-semibold text-[#161212] truncate">
                      +91 {siteData.contact.primaryPhone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B5F5D] group-hover:text-[#B93732] transition" />
              </a>
            </div>

            <div className="service-card-frame">
              <a
                href={`mailto:${siteData.contact.email}`}
                className="group flex h-full items-center justify-between gap-3 rounded-[3px] bg-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B5F5D]">
                      Email Studio
                    </p>
                    <p className="text-sm font-semibold text-[#161212] truncate">
                      {siteData.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B5F5D] group-hover:text-[#B93732] transition" />
              </a>
            </div>

            <div className="service-card-frame">
              <a
                href={siteData.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-3 rounded-[3px] bg-white p-4 sm:p-5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B5F5D]">
                      Studio Location
                    </p>
                    <p className="text-sm font-semibold text-[#161212] truncate">
                      {siteData.location.city} • {siteData.location.pincode}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B5F5D] group-hover:text-[#B93732] transition" />
              </a>
            </div>
          </motion.div>
        </Container>
      </header>
    );
  }

  /* 5. SERVICE DETAILS: Full-Bleed Image Header with Floating Title */
  return (
    <header className="relative pt-32 pb-16 sm:pt-44 sm:pb-24 bg-[#161212] text-white overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={title}
            className="img-enhanced h-full w-full object-cover opacity-55 brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120E0E] via-[#120E0E]/60 to-[#120E0E]/35" />
        </div>
      )}
      <Container className="relative z-10">
        {renderBreadcrumbs(true)}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-[1.5px] w-7 bg-[#B93732]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E05A53]">
              {eyebrow}
            </span>
          </div>
          <h1 className="hero-animated-gradient font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-medium leading-[1.05] tracking-[-0.02em]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base sm:text-lg text-[#E8DFDA] leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </Container>
    </header>
  );
}

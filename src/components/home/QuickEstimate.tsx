import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  Calculator,
  Check,
  Home,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import { useLightbox } from '../../context/useLightbox';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

type ExecutionMode = 'material-labour' | 'labour-only' | 'turnkey';

interface EstimatePackage {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  poster: string;
  video: string;
  icon: typeof Home;
}

const EXECUTION_MODES: {
  id: ExecutionMode;
  label: string;
  note: string;
}[] = [
  {
    id: 'material-labour',
    label: 'Material & Labour',
    note: 'Complete material supply + skilled execution',
  },
  {
    id: 'labour-only',
    label: 'Labour-Only',
    note: 'You supply materials, our artisans execute',
  },
  {
    id: 'turnkey',
    label: 'Turnkey Project',
    note: 'End-to-end design, build & final handover',
  },
];

const ESTIMATE_PACKAGES: EstimatePackage[] = [
  {
    id: 'full-home',
    tag: 'Complete Residence',
    title: 'Full Home Interior',
    description:
      'End-to-end interiors for independent homes and villas—covering bedrooms, living rooms, false ceilings, architectural lighting, and bespoke furniture.',
    highlights: [
      'Master & Guest Bedroom Suites',
      'False Ceiling & Architectural LEDs',
      'Custom Doors, Wardrobes & Partitions',
    ],
    poster: '/images/hero-65.jpg',
    video: '/videos/videos1 (3).mp4',
    icon: Home,
  },
  {
    id: 'bhk-suite',
    tag: 'Apartment Package',
    title: '2 / 3 BHK Interior',
    description:
      'Smart space-maximizing layouts tailored for 2BHK and 3BHK flats with fluted wall panelling, modular wardrobes, TV consoles, and cove ceilings.',
    highlights: [
      'Floor-to-Ceiling Modular Wardrobes',
      'Fluted Headboards & TV Units',
      'POP / Gypsum Cove Lighting',
    ],
    poster: '/images/hero-79.jpg',
    video: '/videos/videos1 (6).mp4',
    icon: BedDouble,
  },
  {
    id: 'commercial',
    tag: 'Business & Facade',
    title: 'Commercial & Showroom',
    description:
      'High-impact showrooms, executive offices, reception counters, glass partitions, and weather-resistant ACP exterior elevations & pergolas.',
    highlights: [
      'Showroom & Retail Display Counters',
      'Executive Cabins & Reception Desks',
      'Exterior ACP Elevation & Pergolas',
    ],
    poster: '/images/hero-59.jpg',
    video: '/videos/videos1 (8).mp4',
    icon: Briefcase,
  },
];

const AREA_OPTIONS = [
  'Under 800 sq. ft.',
  '800 – 1,500 sq. ft.',
  '1,500 – 2,500 sq. ft.',
  '2,500+ sq. ft.',
];

export default function QuickEstimate() {
  const { openLightbox } = useLightbox();
  const [mode, setMode] = useState<ExecutionMode>('material-labour');
  const [selectedPkg, setSelectedPkg] = useState<EstimatePackage | null>(null);
  const [area, setArea] = useState(AREA_OPTIONS[1]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const activeModeObj =
    EXECUTION_MODES.find((m) => m.id === mode) ?? EXECUTION_MODES[0];

  const handleWhatsAppEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPkg) return;

    const lines = [
      `Hello M . C . INTERIOR, I would like a Quick Estimate:`,
      `• Project Type: ${selectedPkg.title}`,
      `• Execution Mode: ${activeModeObj.label}`,
      `• Approx. Area: ${area}`,
      clientName.trim() ? `• Name: ${clientName.trim()}` : '',
      clientPhone.trim() ? `• Phone: ${clientPhone.trim()}` : '',
    ].filter(Boolean);

    const url = `https://wa.me/${siteData.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F5] border-y border-[#E8DFDA]">
      {/* Subtle Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.25] bg-[repeating-linear-gradient(90deg,transparent,transparent_56px,rgba(185,55,50,0.035)_56px,rgba(185,55,50,0.035)_57px)]" />
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(185,55,50,0.08)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="relative z-10">
        {/* Centered Header + Interactive Mode Switcher */}
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-14">
          <SectionHeading
            align="center"
            eyebrow="03 / Cost Estimator"
            title="Get a Quick Estimate for Your Space."
            description="Select your preferred execution model and project type to receive a tailored ballpark quotation from our studio."
          />

          {/* Interactive Execution Mode Switcher */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-sm border border-[#E8DFDA] bg-white p-1.5 shadow-sm">
            {EXECUTION_MODES.map((item) => {
              const isActive = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`rounded-[2px] px-4 py-2 font-geometric text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                    isActive
                      ? 'bg-[#B93732] text-white shadow-xs'
                      : 'text-[#57514A] hover:bg-[#F5EFEA] hover:text-[#161212]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B93732]">
            {activeModeObj.note}
          </p>
        </div>

        {/* 3 Luxury Estimate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {ESTIMATE_PACKAGES.map((pkg, idx) => {
            const Icon = pkg.icon;
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="service-card-frame h-full"
              >
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[3px] bg-gradient-to-b from-white via-[#FAF8F5] to-white">
                  <div>
                    {/* Top Curated Photo Cover — Click Opens Full Project Video in Lightbox */}
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(
                          ESTIMATE_PACKAGES.map((p) => ({
                            type: 'video' as const,
                            src: p.video,
                            title: p.title,
                            category: p.tag,
                          })),
                          idx,
                        )
                      }
                      aria-label={`Play ${pkg.title} project video`}
                      className="group/media relative block w-full aspect-[16/10] overflow-hidden bg-[#161212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
                    >
                      <img
                        src={pkg.poster}
                        alt={pkg.title}
                        loading="lazy"
                        className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover/media:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />

                      {/* Luxury diagonal sheen sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full group-hover/media:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      />

                      {/* Top-left Space Icon */}
                      <span className="absolute top-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#161212]/80 backdrop-blur-md text-[#E05A53] transition-colors duration-300 group-hover/media:bg-[#B93732] group-hover/media:text-white">
                        <Icon className="h-4.5 w-4.5" />
                      </span>

                      {/* Top-right Mode Pill */}
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#161212]/85 backdrop-blur-md px-3 py-1.5 text-white shadow-sm">
                        <Calculator className="h-3 w-3 text-[#E05A53]" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
                          {activeModeObj.label}
                        </span>
                      </div>

                      {/* Centered Play Video Button */}
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-[#161212]/70 backdrop-blur-md text-white shadow-xl transition-all duration-300 group-hover/media:scale-110 group-hover/media:bg-[#B93732] group-hover/media:border-[#B93732]">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </span>
                      </span>

                      {/* Bottom-right Watch Reel Label */}
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-black/65 backdrop-blur-md px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                        <Play className="h-2.5 w-2.5 fill-current text-[#E05A53]" />
                        <span>Watch Video</span>
                      </span>
                    </button>

                    <div className="p-6 sm:p-7 pb-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B93732] mb-1.5">
                        {pkg.tag}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212] group-hover:text-[#B93732] transition-colors">
                        {pkg.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#57514A] leading-relaxed">
                        {pkg.description}
                      </p>

                      <ul className="mt-5 space-y-2 pt-4 border-t border-[#E8DFDA]">
                        {pkg.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs sm:text-sm text-[#1A1515]"
                          >
                            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F5EFEA] text-[#B93732]">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(pkg)}
                      className="group/btn inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#B93732] px-5 py-3.5 font-geometric text-xs font-bold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#962925]"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>

      {/* Interactive Quick Estimate Modal */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedPkg(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-sm border border-[#E8DFDA] bg-[#FAF8F5] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                aria-label="Close estimate modal"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E8DFDA] bg-white text-[#161212] hover:border-[#B93732] hover:text-[#B93732] transition"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B93732]">
                Free Ballpark Quote
              </p>
              <h3 className="mt-1 font-display text-3xl font-medium text-[#161212]">
                {selectedPkg.title}
              </h3>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.16em] text-[#6B5F5D]">
                Mode: {activeModeObj.label}
              </p>

              <form onSubmit={handleWhatsAppEstimate} className="mt-6 space-y-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#161212] mb-2">
                    Approximate Space Area
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {AREA_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setArea(opt)}
                        className={`rounded-sm border px-3 py-2 text-xs font-medium transition ${
                          area === opt
                            ? 'border-[#B93732] bg-[#B93732] text-white'
                            : 'border-[#E8DFDA] bg-white text-[#1A1515] hover:border-[#B93732]/50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="estimate-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#161212] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="estimate-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Anirban Sen"
                      className="w-full rounded-sm border border-[#E8DFDA] bg-white px-3.5 py-2.5 text-sm text-[#161212] focus:border-[#B93732] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="estimate-phone"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#161212] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="estimate-phone"
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full rounded-sm border border-[#E8DFDA] bg-white px-3.5 py-2.5 text-sm text-[#161212] focus:border-[#B93732] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-[#B93732] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#962925]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Get Quote on WhatsApp</span>
                  </button>
                  <Link
                    to="/contact"
                    onClick={() => setSelectedPkg(null)}
                    className="inline-flex items-center justify-center rounded-sm border border-[#161212]/20 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                  >
                    Contact Form
                  </Link>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

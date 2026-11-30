import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Expand, Play } from 'lucide-react';
import { siteData, type GalleryMediaItem } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import { useLightbox, type LightboxItem } from '../context/useLightbox';
import Container from '../components/common/Container';
import PageHeader from '../components/common/PageHeader';

const CATEGORIES: Array<'All' | GalleryMediaItem['category']> = [
  'All',
  'Residential',
  'Modular Kitchen',
  'Commercial & Salon',
  'False Ceiling & Lighting',
  'Exterior & Facade',
  'Project Showcase',
  'Videos',
];

const INITIAL_VISIBLE_COUNT = 12;
const LOAD_STEP = 12;

export default function Gallery() {
  usePageSeo({
    title: 'Gallery & Videos | M . C . INTERIOR — Amta, Howrah',
    description:
      'Browse real residential interiors, modular kitchens, commercial salons, false ceilings, exterior facades, and project walkthrough videos by M . C . INTERIOR.',
  });

  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const galleryTopRef = useRef<HTMLDivElement | null>(null);
  const { openLightbox } = useLightbox();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: siteData.gallery.length };
    for (const item of siteData.gallery) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return siteData.gallery;
    return siteData.gallery.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const hasMore = visibleCount < filteredItems.length;
  const canLoadLess = visibleCount > INITIAL_VISIBLE_COUNT;
  const progressPct = Math.round(
    (visibleItems.length / Math.max(filteredItems.length, 1)) * 100
  );

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        type: item.type,
        src: item.src,
        title: item.title,
        category: item.category,
      })),
    [filteredItems]
  );

  const handleCategoryChange = (category: (typeof CATEGORIES)[number]) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + LOAD_STEP, filteredItems.length));
  };

  const handleLoadLess = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    galleryTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const imageCount = siteData.gallery.filter((g) => g.type === 'image').length;
  const videoCount = siteData.gallery.filter((g) => g.type === 'video').length;

  return (
    <>
      <PageHeader
        variant="minimal-archive"
        eyebrow="Portfolio Archive"
        title="Spaces & Walkthroughs."
        description="A complete collection of completed residential interiors, commercial spaces, and video tours. Click any photo or video to view full screen."
        metaLabel={`${imageCount} Photographs • ${videoCount} Videos`}
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Gallery' }]}
      />

      <section
        ref={galleryTopRef}
        className="relative overflow-hidden py-12 sm:py-20 bg-[#FAF8F5]"
      >
        {/* Subtle Animated Fluted Background & Warm Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.26] bg-[repeating-linear-gradient(90deg,transparent,transparent_52px,rgba(185,55,50,0.035)_52px,rgba(185,55,50,0.035)_53px)]" />
          <motion.div
            animate={{
              x: [-35, 45, -35],
              opacity: [0.35, 0.6, 0.35],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-12 left-[12%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.08)_0%,transparent_70%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          {/* Luxury Category Filter Bar with Item Counts */}
          <div className="mb-10 rounded-sm border border-[#E8DFDA] bg-[#F5EFEA]/75 backdrop-blur-sm p-3 sm:p-4">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count = categoryCounts[category] ?? 0;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative inline-flex items-center gap-2 rounded-sm px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'bg-white text-[#57514A] border border-[#E8DFDA] hover:border-[#B93732] hover:text-[#161212]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-active-tab"
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-sm bg-[#B93732] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 text-[9px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#F5EFEA] text-[#B93732]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {visibleItems.map((item, idx) => (
              <div key={item.id} className="service-card-frame">
                <motion.button
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => openLightbox(lightboxItems, idx)}
                  className="group relative block w-full aspect-[4/3] overflow-hidden rounded-[3px] bg-[#161212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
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

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0B]/90 via-[#0E0B0B]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  {/* Diagonal light-sweep sheen on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />

                  {/* Top Row: Category Pill + Expand/Play Icon */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-sm bg-[#161212]/75 backdrop-blur-md border border-white/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#E05A53]">
                      {item.category}
                    </span>

                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#B93732] group-hover:border-[#B93732] group-hover:scale-110">
                      {item.type === 'video' ? (
                        <Play className="h-4 w-4 fill-current" />
                      ) : (
                        <Expand className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  {/* Bottom Caption with Expanding Crimson Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <h2 className="font-display text-lg sm:text-xl text-white leading-snug">
                      {item.title}
                    </h2>
                    <span className="mt-2 block h-[1.5px] w-7 bg-[#B93732] transition-all duration-300 group-hover:w-14" />
                  </div>
                </motion.button>
              </div>
            ))}
          </motion.div>

          {/* Load More / Load Less Controls with Progress Bar */}
          {(hasMore || canLoadLess) && (
            <div className="mt-14 flex flex-col items-center gap-4">
              <div className="w-full max-w-xs space-y-2 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6B5F5D]">
                  Showing {visibleItems.length} of {filteredItems.length} items
                </p>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#E8DFDA]">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-[#B93732] transition-all duration-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {hasMore && (
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition hover:bg-[#962925]"
                  >
                    <span>
                      Load More (
                      {Math.min(LOAD_STEP, filteredItems.length - visibleCount)})
                    </span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                )}

                {canLoadLess && (
                  <button
                    type="button"
                    onClick={handleLoadLess}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#161212]/25 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                  >
                    <span>Load Less</span>
                    <ChevronUp className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

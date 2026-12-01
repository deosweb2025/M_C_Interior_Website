import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Building2, Hammer, KeyRound, Layers } from 'lucide-react';
import Container from './Container';

interface RibbonItem {
  id: string;
  countTo?: number;
  suffix?: string;
  title: string;
  subtitle: string;
  icon: typeof Award;
}

const RIBBON_ITEMS: RibbonItem[] = [
  {
    id: 'experience',
    countTo: 24,
    suffix: '+',
    title: 'Years Experience',
    subtitle: 'Proven Craftsmanship',
    icon: Award,
  },
  {
    id: 'projects',
    countTo: 500,
    suffix: '+',
    title: 'Projects',
    subtitle: 'Homes & Commercial',
    icon: Building2,
  },
  {
    id: 'material-labour',
    title: 'Material & Labour',
    subtitle: 'Full Package Facility',
    icon: Layers,
  },
  {
    id: 'labour-only',
    title: 'Labour-Only',
    subtitle: 'Skilled Team Available',
    icon: Hammer,
  },
  {
    id: 'turnkey',
    title: 'Turnkey Projects',
    subtitle: 'End-to-End Handover',
    icon: KeyRound,
  },
];

function AnimatedCounter({
  target,
  suffix = '',
  active,
}: {
  target: number;
  suffix?: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let frameId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function CredentialsBand() {
  const bandRef = useRef<HTMLElement>(null);
  const isInView = useInView(bandRef, { once: true, amount: 'some' });

  return (
    <section
      ref={bandRef}
      className="relative overflow-hidden bg-gradient-to-r from-[#962925] via-[#B93732] to-[#962925] text-white border-y border-[#E05A53]/40 shadow-[0_10px_35px_rgba(150,41,37,0.28)]"
    >
      {/* Subtle Luxury Sheen Sweep */}
      <motion.div
        aria-hidden="true"
        animate={{ x: ['-100%', '200%'] }}
        transition={{ duration: 7, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
      />

      <Container className="relative z-10 py-6 sm:py-7">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-white/15">
          {RIBBON_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isLastOddMobile = idx === RIBBON_ITEMS.length - 1;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.9, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
                className={`group flex flex-col items-center text-center px-3 sm:px-4 ${
                  isLastOddMobile ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="mb-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#B93732]">
                  <Icon className="h-5 w-5" />
                </div>

                {item.countTo !== undefined ? (
                  <p className="font-navbar text-lg sm:text-xl font-semibold tracking-wide text-white leading-tight">
                    <AnimatedCounter
                      target={item.countTo}
                      suffix={item.suffix}
                      active={isInView}
                    />{' '}
                    <span className="text-[15px] sm:text-base font-normal">
                      {item.title}
                    </span>
                  </p>
                ) : (
                  <p className="font-navbar text-base sm:text-lg font-normal tracking-wide text-white leading-tight">
                    {item.title}
                  </p>
                )}

                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                  {item.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

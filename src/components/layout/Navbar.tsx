import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { siteData } from '../../data/siteData';
import BrandLogo from '../common/BrandLogo';
import Container from '../common/Container';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isDarkHeroRoute =
    pathname === '/services' ||
    pathname === '/gallery' ||
    pathname === '/contact' ||
    pathname.startsWith('/services/');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLightText = isDarkHeroRoute && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || pathname === '/'
        ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFDA] shadow-sm py-3'
        : isDarkHeroRoute
          ? 'bg-gradient-to-b from-black/65 to-transparent py-5'
          : 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E8DFDA]/70 py-4'
        }`}
    >
      <Container>
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732] rounded-sm"
          >
            <BrandLogo size={56} className="shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <span
                className={`block font-navbar text-2xl sm:text-[1.7rem] font-semibold tracking-[0.05em] transition-colors ${
                  useLightText ? 'text-white' : 'text-[#161212]'
                }`}
              >
                M.C. INTERIOR
              </span>
              <span
                className={`inline-block font-geometric text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mt-1.5 px-2.5 py-[3px] rounded-[2px] transition-colors ${useLightText
                  ? 'bg-[#B93732]/90 border border-[#E05A53]/50 text-white shadow-sm'
                  : 'bg-[#B93732] text-[#FAF8F5] shadow-xs'
                  }`}
              >
                {siteData.company.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
            {siteData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative font-navbar text-[14px] xl:text-[15px] font-semibold uppercase tracking-[0.12em] py-1.5 transition-colors ${
                    isActive
                      ? useLightText
                        ? 'text-[#FF7870] [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]'
                        : 'text-[#B93732]'
                      : useLightText
                      ? 'text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.85)] hover:text-[#F2847D]'
                      : 'text-[#161212] hover:text-[#B93732]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className={`absolute bottom-0 left-0 right-0 h-[2px] ${useLightText ? 'bg-[#E05A53]' : 'bg-[#B93732]'
                          }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${siteData.contact.primaryPhone}`}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 font-geometric text-xs font-bold uppercase tracking-[0.14em] transition ${useLightText
                ? 'border border-white/40 bg-black/35 backdrop-blur-md text-white hover:bg-[#B93732] hover:border-[#B93732]'
                : 'bg-[#161212] text-[#FAF8F5] hover:bg-[#B93732]'
                }`}
            >
              <Phone className="h-3.5 w-3.5 text-[#E05A53]" />
              <span>{siteData.contact.primaryPhone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border transition ${useLightText
              ? 'border-white/25 bg-black/30 text-white'
              : 'border-[#E8DFDA] bg-white text-[#161212]'
              }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#FAF8F5] border-b border-[#E8DFDA] shadow-xl"
          >
            <Container className="py-6">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {siteData.navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-3 px-3 rounded-sm font-display text-2xl transition-colors ${isActive
                        ? 'bg-[#F5EFEA] text-[#B93732] font-medium'
                        : 'text-[#161212] hover:bg-[#F5EFEA]/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-6 pt-5 border-t border-[#E8DFDA] flex flex-col gap-3">
                <a
                  href={`tel:${siteData.contact.primaryPhone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#161212] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F5]"
                >
                  <Phone className="h-4 w-4 text-[#E05A53]" />
                  <span>Call {siteData.contact.primaryPhone}</span>
                </a>
                <p className="text-center text-xs text-[#6B5F5D]">
                  {siteData.location.addressLine1}, {siteData.location.city}
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

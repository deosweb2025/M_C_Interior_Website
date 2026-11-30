import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import BrandLogo from '../common/BrandLogo';
import Container from '../common/Container';

const AMBIENT_MOTES = [
  { left: '8%', delay: 0, duration: 7.5, size: 'h-1 w-1' },
  { left: '19%', delay: 1.4, duration: 9, size: 'h-1.5 w-1.5' },
  { left: '31%', delay: 0.8, duration: 8.2, size: 'h-1 w-1' },
  { left: '44%', delay: 2.1, duration: 10, size: 'h-1.5 w-1.5' },
  { left: '57%', delay: 0.5, duration: 7.8, size: 'h-1 w-1' },
  { left: '68%', delay: 1.8, duration: 9.4, size: 'h-1.5 w-1.5' },
  { left: '80%', delay: 1.1, duration: 8.6, size: 'h-1 w-1' },
  { left: '91%', delay: 2.5, duration: 9.8, size: 'h-1.5 w-1.5' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#1A1414] via-[#151111] to-[#110D0D] text-[#D6CFC5] border-t border-white/10">
      {/* Subtle Top Crimson Architectural Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-40 bg-gradient-to-r from-transparent via-[#B93732] to-transparent"
      />

      {/* Beautiful Animated Warm Aurora Waves & Floating Light Motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: ['-18%', '22%', '-18%'],
            y: [0, -18, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-24 -left-16 h-[320px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(185,55,50,0.3)_0%,transparent_70%)] blur-3xl"
        />
        <motion.div
          animate={{
            x: ['18%', '-22%', '18%'],
            y: [0, 16, 0],
            scale: [1.05, 0.95, 1.05],
          }}
          transition={{
            duration: 17,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-24 -right-12 h-[340px] w-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(224,90,83,0.24)_0%,rgba(250,248,245,0.06)_48%,transparent_74%)] blur-3xl"
        />

        {AMBIENT_MOTES.map((mote, i) => (
          <motion.span
            key={mote.left}
            style={{ left: mote.left }}
            initial={{ bottom: '-8%', opacity: 0 }}
            animate={{
              bottom: ['-8%', '105%'],
              opacity: [0, 0.65, 0.4, 0],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className={`absolute rounded-full ${mote.size} ${
              i % 2 === 0 ? 'bg-[#E05A53]' : 'bg-[#FAF8F5]'
            } blur-[0.5px]`}
          />
        ))}
      </div>

      <Container className="relative z-10 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8"
        >
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size={44} className="shrink-0" />
              <div>
                <span className="block font-display text-2xl sm:text-[1.75rem] font-bold tracking-[0.1em] text-white">
                  {siteData.company.name}
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E05A53] mt-0.5">
                  {siteData.company.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#A8A095] max-w-sm">
              {siteData.company.description}
            </p>

            <div className="pt-1">
              <a
                href={siteData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B93732] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#962925]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E05A53] mb-3.5">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              {siteData.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-[#D6CFC5] hover:text-white transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#B93732] opacity-0 transition-opacity group-hover:opacity-100" />
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E05A53] mb-3.5">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {siteData.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 text-[#D6CFC5] hover:text-white transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#B93732] opacity-0 transition-opacity group-hover:opacity-100" />
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {service.shortTitle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Studio Column */}
          <div className="lg:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E05A53] mb-3.5">
              Studio &amp; Contact
            </h3>

            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#E05A53] shrink-0 mt-1" />
              <p className="text-xs sm:text-sm text-[#D6CFC5] leading-relaxed">
                {siteData.location.fullAddress}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#E05A53] shrink-0 mt-1" />
              <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-medium">
                <a
                  href={`tel:${siteData.contact.primaryPhone}`}
                  className="hover:text-white transition-colors"
                >
                  +91 {siteData.contact.primaryPhone}
                </a>
                <a
                  href={`tel:${siteData.contact.secondaryPhone}`}
                  className="hover:text-white transition-colors"
                >
                  +91 {siteData.contact.secondaryPhone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#E05A53] shrink-0" />
              <a
                href={`mailto:${siteData.contact.email}`}
                className="hover:text-white transition-colors truncate"
              >
                {siteData.contact.email}
              </a>
            </div>

            <a
              href={siteData.location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#E05A53] hover:text-white pt-1 transition-colors"
            >
              <span>View on Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      </Container>

      {/* Centered Lower Footer Area (No "All Rights Reserved") */}
      <div className="relative z-10 border-t border-white/10 bg-[#0D0A0A]">
        <Container className="py-4">
          <div className="flex flex-col items-center justify-center text-center gap-1 text-xs sm:text-sm text-[#A8A095]">
            <p className="font-medium text-[#FAF8F5]">
              {siteData.company.name} — {siteData.company.tagline}
            </p>
            <p>
              Designed &amp; Developed by
              <a
                href="https://www.teamdeoskolkata.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
              >
                Digital Exposure Online Service
              </a>
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

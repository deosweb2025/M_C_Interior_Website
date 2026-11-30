import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteData } from '../../data/siteData';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

export default function ContactPreview() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-[#FAF8F5]">
      {/* Smooth Animated Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: [-35, 45, -35],
            y: [0, -25, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-24 left-[15%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.09)_0%,transparent_70%)] blur-3xl"
        />
        <motion.div
          animate={{
            x: [35, -35, 35],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-24 right-[10%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(224,90,83,0.08)_0%,rgba(245,239,234,0.6)_50%,transparent_72%)] blur-3xl"
        />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Studio Details Card with Animated Tracing Border */}
          <div className="lg:col-span-6 service-card-frame">
            <div className="flex h-full flex-col justify-between rounded-[3px] bg-gradient-to-br from-[#FAF8F5] via-[#F5EFEA] to-white p-7 sm:p-10">
              <div>
                <SectionHeading
                  eyebrow="04 / Visit & Connect"
                  title={siteData.home.cta.heading}
                  description={siteData.home.cta.description}
                />

                <div className="mt-8 space-y-3.5 text-sm">
                  {/* Studio Address */}
                  <div className="group flex items-start gap-4 rounded-sm border border-[#E8DFDA] bg-white/85 p-4 transition-all duration-300 hover:border-[#B93732]/45 hover:bg-white hover:shadow-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5F5D]">
                        Studio Address
                      </p>
                      <p className="mt-1 font-medium text-[#161212] leading-relaxed">
                        {siteData.location.fullAddress}
                      </p>
                    </div>
                  </div>

                  {/* Phone Numbers */}
                  <div className="group flex items-start gap-4 rounded-sm border border-[#E8DFDA] bg-white/85 p-4 transition-all duration-300 hover:border-[#B93732]/45 hover:bg-white hover:shadow-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5F5D]">
                        Direct Phone
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-semibold text-[#161212]">
                        <a
                          href={`tel:${siteData.contact.primaryPhone}`}
                          className="hover:text-[#B93732] transition"
                        >
                          +91 {siteData.contact.primaryPhone}
                        </a>
                        <a
                          href={`tel:${siteData.contact.secondaryPhone}`}
                          className="hover:text-[#B93732] transition"
                        >
                          +91 {siteData.contact.secondaryPhone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="group flex items-start gap-4 rounded-sm border border-[#E8DFDA] bg-white/85 p-4 transition-all duration-300 hover:border-[#B93732]/45 hover:bg-white hover:shadow-sm">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F5EFEA] text-[#B93732] transition-colors group-hover:bg-[#B93732] group-hover:text-white">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5F5D]">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteData.contact.email}`}
                        className="mt-1 inline-block font-medium text-[#161212] hover:text-[#B93732] transition"
                      >
                        {siteData.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8DFDA] flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-sm bg-[#B93732] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition hover:bg-[#962925]"
                >
                  <span>Go to Contact Page</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href={siteData.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#161212]/20 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Map Embed with Luxury Studio Pin Card */}
          <div className="lg:col-span-6 service-card-frame min-h-[380px] sm:min-h-[460px]">
            <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#E8DFDA]">
              <iframe
                title="M.C. Interior Location Map — Amta, Howrah"
                src={siteData.location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[380px] sm:min-h-[460px] border-0"
                allowFullScreen
              />

              {/* Floating Architectural Studio Pin Overlay */}
              <div className="pointer-events-auto absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-sm border border-white/15 bg-[#161212]/90 backdrop-blur-md p-4 text-white shadow-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A53]">
                      Visit Our Studio
                    </p>
                    <p className="font-display text-lg font-medium text-white mt-0.5">
                      {siteData.location.addressLine1}
                    </p>
                    <p className="text-xs text-[#E8DFDA]/80">
                      {siteData.location.city} • {siteData.location.landmark}
                    </p>
                  </div>
                  <a
                    href={siteData.location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open studio location in Google Maps"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#B93732] text-white transition hover:bg-[#E05A53]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import Container from '../components/common/Container';
import PageHeader from '../components/common/PageHeader';

export default function Contact() {
  usePageSeo({
    title: 'Contact Us | M . C . INTERIOR — Amta, Howrah',
    description:
      'Contact M . C . INTERIOR at Mallick Market, Kalatala, Amta, Howrah (Landmark - Mallick Jewellers). Call 7044129911 or 9836989373, or email mcinterior@gmail.com.',
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Residential & Bedroom Interiors',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello M.C. Interior,%0AName: ${encodeURIComponent(
      formData.name
    )}%0APhone: ${encodeURIComponent(
      formData.phone
    )}%0AService: ${encodeURIComponent(
      formData.service
    )}%0ADetails: ${encodeURIComponent(formData.message)}`;

    window.open(
      `https://wa.me/${siteData.contact.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        variant="contact-structured"
        eyebrow="Get in Touch"
        title="Let’s Discuss Your Space."
        description="Reach out by phone, WhatsApp, email, or visit our studio in Amta, Howrah for a personal consultation."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
      />

      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#FAF8F5]">
        {/* Animated Fluted Architectural Background & Warm Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.26] bg-[repeating-linear-gradient(90deg,transparent,transparent_52px,rgba(185,55,50,0.035)_52px,rgba(185,55,50,0.035)_53px)]" />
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
            className="absolute top-16 left-[12%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(185,55,50,0.08)_0%,transparent_70%)] blur-3xl"
          />
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Luxury Consultation Form */}
            <div className="lg:col-span-7 service-card-frame">
              <div className="flex h-full flex-col justify-between rounded-[3px] bg-gradient-to-br from-white via-[#FAF8F5] to-[#F5EFEA]/60 p-6 sm:p-10">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="h-[1.5px] w-6 bg-[#B93732]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B93732]">
                      Project Enquiry
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-medium text-[#161212]">
                    Request a Consultation
                  </h2>
                  <p className="mt-2 text-sm text-[#6B5F5D]">
                    Share your requirements below to connect directly with our team on WhatsApp.
                  </p>

                  {submitted ? (
                    <div className="mt-8 rounded-sm border border-[#B93732]/40 bg-[#F5EFEA] p-6 space-y-3">
                      <div className="flex items-center gap-2.5 text-[#161212]">
                        <CheckCircle2 className="h-5 w-5 text-[#B93732]" />
                        <h3 className="font-display text-2xl font-medium">
                          Enquiry Ready on WhatsApp
                        </h3>
                      </div>
                      <p className="text-sm text-[#57514A]">
                        Thank you, {formData.name}. If WhatsApp did not open automatically, you can call us directly on{' '}
                        <a
                          href={`tel:${siteData.contact.primaryPhone}`}
                          className="font-semibold text-[#161212] underline"
                        >
                          +91 {siteData.contact.primaryPhone}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 text-xs font-mono uppercase tracking-[0.18em] text-[#B93732] hover:text-[#161212]"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#57514A] mb-2"
                          >
                            Your Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Enter your full name"
                            className="w-full rounded-sm border border-[#E8DFDA] bg-white px-4 py-3.5 text-sm text-[#161212] shadow-xs transition focus:border-[#B93732] focus:ring-2 focus:ring-[#B93732]/15 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#57514A] mb-2"
                          >
                            Mobile Number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="10-digit mobile number"
                            className="w-full rounded-sm border border-[#E8DFDA] bg-white px-4 py-3.5 text-sm text-[#161212] shadow-xs transition focus:border-[#B93732] focus:ring-2 focus:ring-[#B93732]/15 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#57514A] mb-2"
                        >
                          Interior Requirement
                        </label>
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          className="w-full rounded-sm border border-[#E8DFDA] bg-white px-4 py-3.5 text-sm text-[#161212] shadow-xs transition focus:border-[#B93732] focus:ring-2 focus:ring-[#B93732]/15 focus:outline-none"
                        >
                          {siteData.services.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Complete Turnkey Interior">
                            Complete Turnkey Interior
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#57514A] mb-2"
                        >
                          Project Details / Location
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({ ...formData, message: e.target.value })
                          }
                          placeholder="Tell us about your home, shop, salon, or space..."
                          className="w-full rounded-sm border border-[#E8DFDA] bg-white px-4 py-3.5 text-sm text-[#161212] shadow-xs transition focus:border-[#B93732] focus:ring-2 focus:ring-[#B93732]/15 focus:outline-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-[#B93732] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-[#962925]"
                        >
                          <Send className="h-4 w-4" />
                          <span>Send Enquiry via WhatsApp</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Purposeful Bottom Strip: How Our Consultation Works */}
                <div className="mt-8 pt-6 border-t border-[#E8DFDA]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B93732] mb-4">
                    What Happens Next
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="rounded-sm border border-[#E8DFDA] bg-[#F5EFEA]/70 p-3.5">
                      <p className="font-display text-lg font-medium text-[#161212]">
                        Site Visit
                      </p>
                      <p className="mt-1 text-xs text-[#6B5F5D] leading-relaxed">
                        On-site measurement &amp; requirement discussion across Howrah.
                      </p>
                    </div>
                    <div className="rounded-sm border border-[#E8DFDA] bg-[#F5EFEA]/70 p-3.5">
                      <p className="font-display text-lg font-medium text-[#161212]">
                        Material Plan
                      </p>
                      <p className="mt-1 text-xs text-[#6B5F5D] leading-relaxed">
                        Layout, laminate, lighting &amp; transparent cost estimate.
                      </p>
                    </div>
                    <div className="rounded-sm border border-[#E8DFDA] bg-[#F5EFEA]/70 p-3.5">
                      <p className="font-display text-lg font-medium text-[#161212]">
                        Turnkey Delivery
                      </p>
                      <p className="mt-1 text-xs text-[#6B5F5D] leading-relaxed">
                        Supervised carpentry, ceiling &amp; finishing to handover.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Dark Obsidian Studio Concierge Card & Framed Map */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="gallery-dark-frame">
                <div className="rounded-[3px] bg-[#161212] text-[#FAF8F5] p-6 sm:p-8 space-y-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E05A53]">
                      Studio Concierge
                    </span>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-medium text-white">
                      Studio Information
                    </h3>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-white/[0.04] p-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#B93732]/20 text-[#E05A53]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A53]">
                          Address
                        </p>
                        <p className="mt-1 text-[#E8DFDA] leading-relaxed">
                          {siteData.location.fullAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-white/[0.04] p-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#B93732]/20 text-[#E05A53]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A53]">
                          Phone
                        </p>
                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-semibold text-white">
                          <a
                            href={`tel:${siteData.contact.primaryPhone}`}
                            className="hover:text-[#E05A53] transition"
                          >
                            +91 {siteData.contact.primaryPhone}
                          </a>
                          <a
                            href={`tel:${siteData.contact.secondaryPhone}`}
                            className="hover:text-[#E05A53] transition"
                          >
                            +91 {siteData.contact.secondaryPhone}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-white/[0.04] p-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#B93732]/20 text-[#E05A53]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A53]">
                          Email
                        </p>
                        <a
                          href={`mailto:${siteData.contact.email}`}
                          className="mt-1 inline-block font-medium text-white hover:text-[#E05A53] transition"
                        >
                          {siteData.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={siteData.location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#B93732] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#962925]"
                    >
                      <span>Get Directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={siteData.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#25D366] hover:border-[#25D366]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="service-card-frame flex-1 min-h-[270px]">
                <div className="relative h-full w-full overflow-hidden rounded-[3px] bg-[#E8DFDA]">
                  <iframe
                    title="M.C. Interior Studio Map"
                    src={siteData.location.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full min-h-[270px] border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

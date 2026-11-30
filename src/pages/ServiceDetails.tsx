import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Expand, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';
import { usePageSeo } from '../utils/seo';
import { useLightbox, type LightboxItem } from '../context/useLightbox';
import Container from '../components/common/Container';
import PageHeader from '../components/common/PageHeader';
import NotFound from './NotFound';

export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = siteData.services.find((s) => s.slug === slug);
  const { openLightbox } = useLightbox();

  usePageSeo({
    title: service
      ? `${service.title} | M . C . INTERIOR`
      : 'Service Not Found | M . C . INTERIOR',
    description: service
      ? service.description
      : 'Explore interior services at M . C . INTERIOR.',
  });

  if (!service) {
    return <NotFound />;
  }

  const relatedServices = siteData.services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const lightboxItems: LightboxItem[] = service.galleryImages.map((src, i) => ({
    type: 'image',
    src,
    title: `${service.title} — Reference ${i + 1}`,
    category: service.shortTitle,
  }));

  return (
    <>
      <PageHeader
        variant="parallax-detail"
        eyebrow={`Service ${service.index} • ${service.shortTitle}`}
        title={service.title}
        description={service.subtitle}
        image={service.image}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: service.shortTitle },
        ]}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F5]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-display text-3xl font-medium text-[#161212]">
                  Overview &amp; Execution
                </h2>
                <p className="mt-4 text-base text-[#57514A] leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Scope of Work */}
              <div className="rounded-sm border border-[#E8DFDA] bg-[#F5EFEA] p-6 sm:p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#B93732] mb-5">
                  Scope of Work Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.scope.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#161212]"
                    >
                      <Check className="h-4 w-4 text-[#B93732] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Gallery */}
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212] mb-5">
                  Project References
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.galleryImages.map((imgSrc, idx) => (
                    <button
                      key={imgSrc + idx}
                      type="button"
                      onClick={() => openLightbox(lightboxItems, idx)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E8DFDA] bg-[#161212] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
                    >
                      <img
                        src={imgSrc}
                        alt={`${service.title} work ${idx + 1}`}
                        loading="lazy"
                        className="img-enhanced h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-sm border border-[#E8DFDA] bg-white p-6 sm:p-7 space-y-5 sticky top-24">
                <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-[#B93732]">
                  Key Highlights
                </h3>
                <ul className="space-y-3 text-sm text-[#57514A]">
                  {service.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B93732] shrink-0 mt-2" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#E8DFDA] space-y-3">
                  <a
                    href={`tel:${siteData.contact.primaryPhone}`}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#161212] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#B93732]"
                  >
                    <Phone className="h-4 w-4 text-[#E05A53]" />
                    <span>Call {siteData.contact.primaryPhone}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#161212]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#161212] transition hover:border-[#B93732] hover:text-[#B93732]"
                  >
                    <span>Request Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#6B5F5D] hover:text-[#161212] pt-2"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Services</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Services */}
          <div className="mt-20 pt-14 border-t border-[#E8DFDA]">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#161212] mb-8">
              Other Interior Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group rounded-sm border border-[#E8DFDA] bg-white overflow-hidden transition hover:border-[#B93732]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#161212]">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      loading="lazy"
                      className="img-enhanced h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#B93732]">
                      {rel.index}
                    </span>
                    <h4 className="font-display text-xl font-medium text-[#161212] mt-1 group-hover:text-[#B93732] transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

import { Phone } from 'lucide-react';
import { siteData } from '../../data/siteData';

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.256.588 4.456 1.707 6.394L3.09 28.8l6.565-1.722a12.74 12.74 0 0 0 6.347 1.684h.005c7.058 0 12.801-5.743 12.801-12.801 0-3.42-1.331-6.634-3.748-9.051A12.717 12.717 0 0 0 16.002 3.2Zm7.456 18.234c-.314.885-1.832 1.694-2.53 1.797-.646.096-1.464.136-2.363-.15-.544-.173-1.242-.403-2.137-.79-3.76-1.622-6.215-5.411-6.403-5.662-.187-.251-1.529-2.035-1.529-3.883 0-1.847.967-2.755 1.31-3.131.344-.376.75-.47 1-.47.25 0 .5.002.719.013.23.012.539-.088.844.644.312.752 1.062 2.598 1.155 2.786.094.188.156.407.031.658-.125.25-.187.407-.375.626-.187.22-.394.49-.562.658-.188.188-.383.392-.165.768.219.376.972 1.604 2.087 2.598 1.434 1.278 2.643 1.674 3.019 1.862.375.188.594.157.813-.094.219-.25.938-1.095 1.188-1.471.25-.376.5-.313.844-.188.344.125 2.188 1.032 2.563 1.22.375.188.625.282.719.438.094.157.094.907-.22 1.792Z" />
    </svg>
  );
}

export default function FloatingCallButton() {
  return (
    <>
      {/* Mobile: Sleek Bottom Floating Action Dock */}
      <div className="sm:hidden fixed bottom-3.5 left-4 right-4 z-40 grid grid-cols-2 gap-2 rounded-full bg-[#161212]/90 backdrop-blur-md p-1.5 border border-white/15 shadow-2xl">
        <a
          href={siteData.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${siteData.company.name} on WhatsApp`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition active:scale-95"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${siteData.contact.primaryPhone}`}
          aria-label={`Call ${siteData.company.name} at ${siteData.contact.primaryPhone}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B93732] py-2.5 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition active:scale-95"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>Call Now</span>
        </a>
      </div>

      {/* Desktop: Stacked Circular Floating Icon Buttons */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <a
          href={siteData.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${siteData.company.name} on WhatsApp`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl border border-white/25 transition-all duration-300 hover:scale-105 hover:bg-[#1EB956] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>

        <a
          href={`tel:${siteData.contact.primaryPhone}`}
          aria-label={`Call ${siteData.company.name} at ${siteData.contact.primaryPhone}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#B93732] border border-white/25 text-white shadow-2xl transition-all duration-300 hover:bg-[#161212] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B93732]"
        >
          <Phone className="h-5 w-5 shrink-0" />
        </a>
      </div>
    </>
  );
}

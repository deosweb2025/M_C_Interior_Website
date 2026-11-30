import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/common/Container';
import { usePageSeo } from '../utils/seo';

export default function NotFound() {
  usePageSeo({
    title: 'Page Not Found | M . C . INTERIOR',
    description: 'The requested page could not be found.',
  });

  return (
    <section className="min-h-[75vh] flex items-center justify-center py-32 bg-[#FAF8F5]">
      <Container>
        <div className="max-w-xl mx-auto text-center space-y-5">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#B93732]">
            Error 404
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-medium text-[#161212]">
            Page Not Found
          </h1>
          <p className="text-base text-[#6B5F5D] leading-relaxed">
            The page you are looking for may have been moved or does not exist.
            Return to our homepage to explore our interior services and gallery.
          </p>
          <div className="pt-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#161212] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#B93732]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

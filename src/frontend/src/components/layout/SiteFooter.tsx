import { Link } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'hnk-farm'
  );

  return (
    <footer className="bg-charcoal text-cream py-16">
      <div className="container-luxury">
        <div className="border-t border-gold/30 pt-12">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="logo-text text-cream mb-4">HNK Farm — Est. 1986</h3>
              <p className="text-cream/70 text-sm">Shimla, Himachal Pradesh</p>
            </div>

            <nav className="flex flex-wrap gap-6 md:justify-end">
              <Link to="/" className="footer-link">
                The Orchard
              </Link>
              <Link to="/collection" className="footer-link">
                The Collection
              </Link>
              <Link to="/journey" className="footer-link">
                Journey
              </Link>
              <Link to="/direct-circle" className="footer-link">
                Direct Circle
              </Link>
              <Link to="/contact" className="footer-link">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/60">
            <p>© {currentYear} HNK Farm. All Rights Reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with <Heart className="w-3.5 h-3.5 text-gold fill-gold" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

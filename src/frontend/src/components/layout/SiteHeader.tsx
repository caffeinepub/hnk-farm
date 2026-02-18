import { Link, useNavigate } from '@tanstack/react-router';
import { useHeaderScrollState } from '../../hooks/useHeaderScrollState';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';

export default function SiteHeader() {
  const isScrolled = useHeaderScrollState(80);
  const navigate = useNavigate();
  const { identity, clear, login, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (path: string, sectionId?: string) => {
    if (sectionId && window.location.pathname === '/') {
      scrollToSection(sectionId);
    } else if (sectionId) {
      navigate({ to: '/' }).then(() => {
        setTimeout(() => scrollToSection(sectionId), 100);
      });
    } else {
      navigate({ to: path });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-sm border-b border-gold/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="logo-text">
            HNK Farm
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('/', 'orchard')}
              className="nav-link"
            >
              The Orchard
            </button>
            <button
              onClick={() => handleNavClick('/collection')}
              className="nav-link"
            >
              Collection
            </button>
            <button
              onClick={() => handleNavClick('/journey')}
              className="nav-link"
            >
              Journey
            </button>
            <button
              onClick={() => handleNavClick('/direct-circle')}
              className="nav-link"
            >
              Direct Circle
            </button>
            <button
              onClick={() => handleNavClick('/contact')}
              className="nav-link"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={handleAuth}
              disabled={isLoggingIn}
              className="text-sm text-charcoal/70 hover:text-charcoal transition-colors disabled:opacity-50"
            >
              {isLoggingIn ? 'Logging in...' : isAuthenticated ? 'Logout' : 'Login'}
            </button>
            <button
              onClick={() => navigate({ to: '/collection' })}
              className="gold-button"
            >
              Reserve Harvest
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

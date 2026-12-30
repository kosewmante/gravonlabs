import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Workshop } from './pages/Workshop';
import { Resources } from './pages/Resources';
import { CloudServices } from './pages/CloudServices';
import { NotFound } from './pages/NotFound';
import { Footer } from './components/Footer';
import { BrandLogo } from './components/BrandLogo';
import './index.css';

const NAV_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'work' },
  { label: 'Approach', id: 'approach' },
];

function NavigationBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile drawer automatically on route change or Escape key
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const goToAnchor = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + targetId);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="top-nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', color: 'inherit' }}
            onClick={() => setMenuOpen(false)}
          >
            <BrandLogo variant="light" />
          </Link>
        </div>

        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={'/#' + item.id}
              className="nav-link"
              onClick={(e) => goToAnchor(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/cloud"
            className={`nav-link ${location.pathname === '/cloud' ? 'is-active' : ''}`}
          >
            Cloud
          </Link>
          <Link
            to="/resources"
            className={`nav-link ${location.pathname.startsWith('/resources') ? 'is-active' : ''}`}
          >
            Resources
          </Link>
          <Link
            to="/workshop"
            className={`nav-link ${location.pathname === '/workshop' ? 'is-active' : ''}`}
          >
            Workshop
          </Link>
          <Link
            to="/about"
            className={`nav-link ${location.pathname === '/about' ? 'is-active' : ''}`}
          >
            About
          </Link>
        </div>

        <div className="nav-actions">
          {location.pathname === '/workshop' ? (
            <a href="#register" className="btn btn--primary nav-cta-desktop">
              Reserve my seat
            </a>
          ) : (
            <a
              href="/#contact"
              className="btn btn--primary nav-cta-desktop"
              onClick={(e) => goToAnchor(e, 'contact')}
            >
              Book a call
            </a>
          )}

          <button
            type="button"
            className="nav-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-nav-drawer" role="menu">
          <div className="mobile-nav-list">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={'/#' + item.id}
                className="mobile-nav-link"
                role="menuitem"
                onClick={(e) => goToAnchor(e, item.id)}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/cloud"
              role="menuitem"
              className={`mobile-nav-link ${location.pathname === '/cloud' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Cloud &amp; Security
            </Link>
            <Link
              to="/resources"
              role="menuitem"
              className={`mobile-nav-link ${location.pathname.startsWith('/resources') ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              to="/workshop"
              role="menuitem"
              className={`mobile-nav-link ${location.pathname === '/workshop' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Workshop
            </Link>
            <Link
              to="/about"
              role="menuitem"
              className={`mobile-nav-link ${location.pathname === '/about' ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>

            <div className="mobile-nav-cta">
              {location.pathname === '/workshop' ? (
                <a
                  href="#register"
                  className="btn btn--primary btn--block"
                  onClick={() => setMenuOpen(false)}
                >
                  Reserve my seat
                </a>
              ) : (
                <a
                  href="/#contact"
                  className="btn btn--primary btn--block"
                  onClick={(e) => goToAnchor(e, 'contact')}
                >
                  Book a call
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    // Reset scroll on route change, but respect in-page anchor deep-links (/#work).
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-layout">
      <NavigationBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cloud" element={<CloudServices />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/:slug" element={<Resources />} />
        <Route path="/workshop" element={<Workshop />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

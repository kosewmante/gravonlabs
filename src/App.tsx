import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Workshop } from './pages/Workshop';
import { Resources } from './pages/Resources';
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

  const goToAnchor = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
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
          <Link to="/" style={{ display: 'flex', alignItems: 'center', color: 'inherit' }}>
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
            <a href="#register" className="btn btn--primary">
              Reserve my seat
            </a>
          ) : (
            <a href="/#contact" className="btn btn--primary" onClick={(e) => goToAnchor(e, 'contact')}>
              Book a call
            </a>
          )}
        </div>
      </div>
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

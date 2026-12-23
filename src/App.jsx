import { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';
import logoPaper from './assets/orbital/logo-raksa-paper.png';
import logoInk from './assets/orbital/logo-raksa-ink.png';
import './styles/App.css';

const About = lazy(() => import('./components/About.jsx'));
const Projects = lazy(() => import('./components/Projects.jsx'));
const Community = lazy(() => import('./components/Community.jsx'));
const Resume = lazy(() => import('./components/Resume.jsx'));
const Contact = lazy(() => import('./components/Contact.jsx'));
const NotFound = lazy(() => import('./components/NotFound.jsx'));

const navItems = [
  { to: '/', label: 'Index', end: true },
  { to: '/projects', label: 'Works' },
  { to: '/about', label: 'About' },
  { to: '/community', label: 'Community' },
  { to: '/resume', label: 'CV' },
  { to: '/contact', label: 'Contact' }
];

function RouteFallback() {
  return (
    <div className="route-fallback" aria-live="polite" aria-label="Loading page">
      <div className="skeleton-bar skeleton-bar--lg" />
      <div className="skeleton-bar skeleton-bar--md" />
      <div className="skeleton-bar" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const variant = pathname === '/' ? 'dark' : pathname === '/about' ? 'mineral' : 'light';
  const logoSrc = variant === 'light' ? logoInk : logoPaper;

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className={`navbar navbar--${variant}`}>
      <nav className="nav-container" aria-label="Main Navigation">
        <Link to="/" className="brand-link" onClick={closeMobileMenu} aria-label="Veasna Naraksa — Home">
          <img
            src={logoSrc}
            alt="RAKSA"
            className="brand-logo"
            width="44"
            height="24"
          />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
        </button>

        <div
          className={`mobile-backdrop ${mobileMenuOpen ? 'open' : ''}`}
          onClick={closeMobileMenu}
          aria-hidden="true"
        />

        <div className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={<RouteFallback />}>
      <ScrollToTop />
      <Routes location={location}>
        <Route
          path="/"
          element={
            <ErrorBoundary sectionName="Home">
              <Hero />
            </ErrorBoundary>
          }
        />
        <Route
          path="/about"
          element={
            <ErrorBoundary sectionName="About">
              <About />
            </ErrorBoundary>
          }
        />
        <Route
          path="/projects"
          element={
            <ErrorBoundary sectionName="Projects">
              <Projects />
            </ErrorBoundary>
          }
        />
        <Route
          path="/community"
          element={
            <ErrorBoundary sectionName="Community">
              <Community />
            </ErrorBoundary>
          }
        />
        <Route
          path="/resume"
          element={
            <ErrorBoundary sectionName="Resume">
              <Resume />
            </ErrorBoundary>
          }
        />
        <Route
          path="/contact"
          element={
            <ErrorBoundary sectionName="Contact">
              <Contact />
            </ErrorBoundary>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="app-main">
          <AppRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
}

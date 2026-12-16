import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { business, notFound, pages, whatsappLink } from './content.js';
import Home from './pages/Home.jsx';
import { BusinessServices, CommunityServices } from './pages/Services.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const links = [
  ['/services', 'Business services'],
  ['/community', 'Community services'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const button = useRef(null);

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="logo">
          <img src="/images/logo.webp" alt="Mozy IT, home" width="600" height="180" />
        </Link>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo-light.webp" alt="Mozy IT" width="600" height="180" className="footer-logo" loading="lazy" />
          <p>{business.address}</p>
        </div>
        <nav aria-label="Footer">
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </nav>
        <div className="footer-contact">
          <a href={`tel:${business.phoneIntl}`}>{business.phone}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <a href={business.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} {business.legalName}</p>
    </footer>
  );
}

function PageEffects() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const page = pages[pathname.replace(/(.)\/$/, '$1')] ?? notFound;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!first.current) window.scrollTo(0, 0);
    first.current = false;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PageEffects />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<BusinessServices />} />
          <Route path="/community" element={<CommunityServices />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div className="quick-bar">
        <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp us</a>
        <a href={`tel:${business.phoneIntl}`}>Call</a>
      </div>
    </>
  );
}

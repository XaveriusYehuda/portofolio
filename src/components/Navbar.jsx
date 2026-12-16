import { useEffect, useState } from 'react';
import { Anchor, FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Navbar({ lang, setLang, copy, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: copy.nav.overview },
    { id: 'experience', label: copy.nav.experience },
    { id: 'field-work', label: copy.nav.fieldWork },
    { id: 'software', label: copy.nav.software },
    { id: 'skills', label: copy.nav.skills },
    { id: 'contact', label: copy.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#overview"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
        >
          <span className="brand-mark__badge" aria-hidden="true">
            <Anchor size={18} strokeWidth={2.2} />
          </span>
          <span className="brand-mark__text">
            <span className="brand-mark__name">Xaverius Yehuda</span>
            <span className="brand-mark__sub">NETOPS • SYSTEMS • DEV</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-toggle__btn ${lang === 'id' ? 'lang-toggle__btn--active' : ''}`}
              onClick={() => setLang('id')}
            >
              ID
            </button>
            <button
              type="button"
              className={`lang-toggle__btn ${lang === 'en' ? 'lang-toggle__btn--active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>

          <MagneticButton
            as="a"
            href={PROFILE.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm navbar__cv-desktop"
          >
            <FileDown size={15} />
            <span>{copy.nav.downloadCv}</span>
          </MagneticButton>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            href={PROFILE.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
            style={{ marginTop: 6 }}
          >
            <FileDown size={15} />
            <span>{copy.nav.downloadCv}</span>
          </a>
        </div>
      )}
    </header>
  );
}

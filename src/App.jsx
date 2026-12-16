import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import anime from 'animejs/lib/anime.es.js';
import { CheckCircle2, Github, Instagram, Linkedin } from 'lucide-react';
import { PROFILE, UI_COPY } from './data/portfolioData';
import ParallaxBackdrop from './components/ParallaxBackdrop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MetricsBand from './components/MetricsBand';
import ExperienceSection from './components/ExperienceSection';
import FieldPortfolioSection from './components/FieldPortfolioSection';
import SoftwareProjectsSection from './components/SoftwareProjectsSection';
import CompetenciesSection from './components/CompetenciesSection';
import ContactSection from './components/ContactSection';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [lang, setLang] = useState('id');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const lenisRef = useRef(null);
  const toastRef = useRef(null);

  const copy = UI_COPY[lang];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  useEffect(() => {
    if (!toastMsg || !toastRef.current) return;
    anime({
      targets: toastRef.current,
      translateY: [18, 0],
      opacity: [0, 1],
      duration: 280,
      easing: 'easeOutExpo',
    });
  }, [toastMsg]);

  const handleNavigate = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -74 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setToastMsg(`${copy.contact.copyToast}: ${value}`);
      setTimeout(() => setToastMsg(''), 2600);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <>
      <ParallaxBackdrop />

      <div className="app-shell">
        <Navbar lang={lang} setLang={setLang} copy={copy} onNavigate={handleNavigate} />

        <main>
          <HeroSection
            lang={lang}
            copy={copy}
            onExplore={() => handleNavigate('field-work')}
          />
          <MetricsBand metrics={copy.metrics} />
          <ExperienceSection lang={lang} copy={copy} />
          <FieldPortfolioSection
            lang={lang}
            copy={copy}
            onSelectProject={setSelectedProject}
          />
          <SoftwareProjectsSection
            lang={lang}
            copy={copy}
            onSelectProject={setSelectedProject}
          />
          <CompetenciesSection lang={lang} copy={copy} />
          <ContactSection copy={copy} onCopy={handleCopy} />
        </main>

        <footer className="footer">
          <div className="container footer__inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <div className="footer__links">
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={16} />
              </a>
              <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <span>{copy.footer.rights}</span>
            </div>
          </div>
        </footer>
      </div>

      <LightboxModal
        project={selectedProject}
        lang={lang}
        copy={copy}
        onClose={() => setSelectedProject(null)}
      />

      {toastMsg && (
        <div ref={toastRef} className="toast-banner" role="status">
          <CheckCircle2 size={16} />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}

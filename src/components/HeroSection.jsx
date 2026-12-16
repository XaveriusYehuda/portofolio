import { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import {
  Anchor,
  ArrowDownRight,
  Award,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import TiltCard from './TiltCard';

export default function HeroSection({ lang, copy, onExplore }) {
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    anime
      .timeline({ easing: 'easeOutExpo' })
      .add({
        targets: '.hero-animate',
        translateY: [26, 0],
        opacity: [0, 1],
        duration: 820,
        delay: anime.stagger(85),
      })
      .add(
        {
          targets: '.hero-stage-animate',
          scale: [0.95, 1],
          opacity: [0, 1],
          duration: 860,
        },
        '-=620'
      );

    let scrollY = window.scrollY;
    let rafId = null;

    const updateParallax = () => {
      if (portraitWrapRef.current) {
        const offset = Math.min(scrollY, 640) * 0.04;
        portraitWrapRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      rafId = null;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="overview" ref={heroRef} className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__eyebrow hero-animate">
            <Anchor size={14} color="#669fff" />
            <span>{copy.hero.badge}</span>
          </div>

          <h1 className="hero__title hero-animate">
            {copy.hero.headlineLead}
            <span className="hero__title-accent">{copy.hero.headlineAccent}</span>
          </h1>

          <div className="hero__identity hero-animate">
            <span className="hero__name">{PROFILE.name}</span>
            <span>•</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={15} color="#669fff" />
              {PROFILE.location}
            </span>
          </div>

          <p className="hero__summary hero-animate">{copy.hero.summary}</p>

          <div className="hero__ctas hero-animate">
            <MagneticButton type="button" className="btn btn--primary" onClick={onExplore}>
              <span>{copy.hero.ctaPrimary}</span>
              <ArrowDownRight size={18} />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={PROFILE.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <FileDown size={17} />
              <span>{copy.hero.ctaSecondary}</span>
            </MagneticButton>
          </div>

          <div className="hero__bottom-row hero-animate">
            <div className="hero__meta-pills">
              <span className="meta-pill meta-pill--gold">
                <Award size={14} />
                Gold Medal — IIIEX 2025
              </span>
              <span className="meta-pill">MikroTik • Cisco • Ruijie • UniFi</span>
              <span className="meta-pill">React.js • Node.js • Linux VPS</span>
            </div>

            <div className="hero__socials" aria-label="Social profiles">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={16} />
                <span>{PROFILE.instagramDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div ref={portraitWrapRef} className="hero-stage hero-stage-animate">
          <TiltCard
            className="glass-card portrait-showcase"
            options={{ max: 5, speed: 450, glare: true, 'max-glare': 0.14, scale: 1.01 }}
          >
            <div className="portrait-showcase__media">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                className="portrait-showcase__img"
              />
              <div className="portrait-showcase__scrim" />
              <div className="portrait-showcase__badge-top">
                <span className="status-dot" />
                <span>{lang === 'id' ? 'Terbuka untuk Peluang' : 'Open to Opportunities'}</span>
              </div>
            </div>

            <div className="portrait-showcase__dock">
              <div className="portrait-showcase__identity">
                <div>
                  <div className="portrait-showcase__name">{PROFILE.shortName}</div>
                  <div className="portrait-showcase__role">
                    {lang === 'id' ? 'Network Infrastructure & Full-Stack Dev' : 'Network Infrastructure & Full-Stack Dev'}
                  </div>
                </div>
                <span className="badge-cat">GPA 3.61</span>
              </div>

              <div className="portrait-showcase__stats">
                <div className="dock-stat">
                  <span className="dock-stat__val">{copy.hero.statSites}</span>
                  <span className="dock-stat__lbl">{copy.hero.statSitesLabel}</span>
                </div>
                <div className="dock-stat">
                  <span className="dock-stat__val">{copy.hero.statSla}</span>
                  <span className="dock-stat__lbl">{copy.hero.statSlaLabel}</span>
                </div>
                <div className="dock-stat">
                  <span className="dock-stat__val">{copy.hero.statVps}</span>
                  <span className="dock-stat__lbl">{copy.hero.statVpsLabel}</span>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

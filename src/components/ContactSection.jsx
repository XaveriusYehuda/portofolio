import {
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import TiltCard from './TiltCard';

export default function ContactSection({ copy, onCopy }) {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <div className="section__eyebrow">{copy.contact.eyebrow}</div>
          <h2 className="section__title">{copy.contact.title}</h2>
          <p className="section__subtitle">{copy.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <button
              type="button"
              className="contact-item glass-card"
              onClick={() => onCopy(PROFILE.email)}
            >
              <div className="contact-item__top">
                <Mail size={19} />
                <Copy size={14} />
              </div>
              <span className="contact-item__label">Email ({copy.contact.copyHint})</span>
              <span className="contact-item__val">{PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item glass-card"
            >
              <div className="contact-item__top">
                <Phone size={19} />
                <ExternalLink size={14} />
              </div>
              <span className="contact-item__label">Phone / WhatsApp</span>
              <span className="contact-item__val">{PROFILE.phone}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item glass-card"
            >
              <div className="contact-item__top">
                <Linkedin size={19} />
                <ExternalLink size={14} />
              </div>
              <span className="contact-item__label">LinkedIn</span>
              <span className="contact-item__val">{PROFILE.linkedinDisplay}</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item glass-card"
            >
              <div className="contact-item__top">
                <Github size={19} />
                <ExternalLink size={14} />
              </div>
              <span className="contact-item__label">GitHub</span>
              <span className="contact-item__val">{PROFILE.githubDisplay}</span>
            </a>

            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item glass-card"
            >
              <div className="contact-item__top">
                <Instagram size={19} />
                <ExternalLink size={14} />
              </div>
              <span className="contact-item__label">Instagram</span>
              <span className="contact-item__val">{PROFILE.instagramDisplay}</span>
            </a>

            <div className="contact-item glass-card">
              <div className="contact-item__top">
                <MapPin size={19} />
                <Check size={14} />
              </div>
              <span className="contact-item__label">Base Location</span>
              <span className="contact-item__val">{PROFILE.location}</span>
            </div>
          </div>

          <TiltCard
            className="glass-card cv-spotlight"
            options={{ max: 5, scale: 1.01, glare: true, 'max-glare': 0.14 }}
          >
            <div>
              <div className="section__eyebrow" style={{ marginBottom: 8 }}>
                ATS RESUME
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '0 0 10px' }}>
                {copy.contact.cvCardTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                {copy.contact.cvCardDesc}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <MagneticButton
                as="a"
                href={PROFILE.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <FileDown size={17} />
                <span>{copy.contact.cvCardBtn}</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}`}
                className="btn btn--outline"
              >
                <Mail size={16} />
                <span>{copy.contact.directAction}</span>
              </MagneticButton>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

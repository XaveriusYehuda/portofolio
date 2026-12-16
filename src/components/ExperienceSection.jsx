import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EXPERIENCES } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function ExperienceSection({ lang, copy }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__header">
          <div className="section__eyebrow">{copy.experience.eyebrow}</div>
          <h2 className="section__title">{copy.experience.title}</h2>
          <p className="section__subtitle">{copy.experience.subtitle}</p>
        </div>

        <div className="experience-layout">
          <div className="timeline">
            {EXPERIENCES.map((exp) => (
              <TiltCard
                key={exp.id}
                className="glass-card timeline-card"
                options={{ max: 3.5, scale: 1.006, 'max-glare': 0.08 }}
              >
                <div className="timeline-card__top">
                  <span className="timeline-card__period">{exp.period}</span>
                  <span className="timeline-card__type">{exp.type[lang]}</span>
                </div>
                <h3 className="timeline-card__role">{exp.role}</h3>
                <div className="timeline-card__org">{exp.org}</div>
                <div className="timeline-card__highlight">{exp.highlight}</div>
                <ul className="timeline-card__points">
                  {exp.points[lang].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </div>

          <aside className="glass-card achievements-panel">
            <h3 className="achievements-panel__title">
              <Trophy size={20} color="#fbbf24" />
              <span>{copy.experience.achievementsTitle}</span>
            </h3>

            <div className="achievement-list">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.title} className="achievement-item">
                  <div className="achievement-item__meta">
                    <span className="achievement-item__badge">{item.badge}</span>
                    <span className="achievement-item__year">{item.year}</span>
                  </div>
                  <div className="achievement-item__title">{item.title}</div>
                  <div className="achievement-item__detail">{item.detail[lang]}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Cpu, Database, Globe, Images } from 'lucide-react';
import { SOFTWARE_PROJECTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

const ICONS = {
  'asa-logistic': Database,
  'andzuru-monitor': Cpu,
  skinthesia: Globe,
};

export default function SoftwareProjectsSection({ lang, copy, onSelectProject }) {
  return (
    <section id="software" className="section">
      <div className="container">
        <div className="section__header">
          <div className="section__eyebrow">{copy.software.eyebrow}</div>
          <h2 className="section__title">{copy.software.title}</h2>
          <p className="section__subtitle">{copy.software.subtitle}</p>
        </div>

        <div className="software-grid">
          {SOFTWARE_PROJECTS.map((item) => {
            const Icon = ICONS[item.id] || Globe;
            return (
              <TiltCard
                key={item.id}
                className="glass-card project-card software-card"
                role="button"
                tabIndex={0}
                options={{ max: 6, speed: 420, glare: true, 'max-glare': 0.14 }}
                onClick={() => onSelectProject(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(item);
                  }
                }}
              >
                <div className="project-card__media">
                  <img
                    src={item.photos[0].src}
                    alt={item.title}
                    loading="lazy"
                    className="project-card__img"
                  />
                  <div className="project-card__scanline" />
                  <div className="project-card__overlay" />
                  <div className="project-card__badges">
                    <span className="badge-cat">{item.category[lang]}</span>
                    <span className="badge-photos">
                      <Images size={12} />
                      <span>
                        {item.photos.length} {copy.software.screensLabel}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="software-card__body">
                  <div className="software-card__head">
                    <div className="software-card__icon">
                      <Icon size={18} />
                    </div>
                    <span className="software-card__period">{item.period}</span>
                  </div>

                  <div>
                    <div className="software-card__client">{item.client}</div>
                    <h3 className="software-card__title">{item.title}</h3>
                  </div>

                  <p className="software-card__summary">{item.summary[lang]}</p>

                  <div className="software-card__impact">{item.impact[lang]}</div>

                  <div className="stack-tags">
                    {item.stack.map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__footer">
                    <span>{copy.software.inspectBtn}</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

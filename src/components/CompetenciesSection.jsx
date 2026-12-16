import { Code2, Network, Server, Users } from 'lucide-react';
import { COMPETENCY_GROUPS } from '../data/portfolioData';
import TiltCard from './TiltCard';

const GROUP_ICONS = {
  network: Network,
  server: Server,
  web: Code2,
  core: Users,
};

export default function CompetenciesSection({ lang, copy }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section__header">
          <div className="section__eyebrow">{copy.skills.eyebrow}</div>
          <h2 className="section__title">{copy.skills.title}</h2>
          <p className="section__subtitle">{copy.skills.subtitle}</p>
        </div>

        <div className="competency-grid">
          {COMPETENCY_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Network;
            return (
              <TiltCard
                key={group.id}
                className="glass-card competency-card"
                options={{ max: 4.5, scale: 1.01, 'max-glare': 0.08 }}
              >
                <h3 className="competency-card__title">
                  <Icon size={19} color="#38bdf8" />
                  <span>{group.title[lang]}</span>
                </h3>
                <div className="competency-pills">
                  {group.items.map((skill) => (
                    <span key={skill} className="competency-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

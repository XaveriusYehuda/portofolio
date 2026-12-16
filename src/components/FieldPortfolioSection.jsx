import { useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { ArrowUpRight, Images, ZoomIn } from 'lucide-react';
import { FIELD_CATEGORIES, FIELD_PROJECTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function FieldPortfolioSection({ lang, copy, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const gridRef = useRef(null);

  const counts = useMemo(() => {
    const map = { all: FIELD_PROJECTS.length };
    FIELD_PROJECTS.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return FIELD_PROJECTS;
    return FIELD_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = grid.querySelectorAll('.project-card');
    anime.remove(cards);
    anime({
      targets: cards,
      opacity: [0, 1],
      translateY: [24, 0],
      scale: [0.97, 1],
      duration: 540,
      delay: anime.stagger(45),
      easing: 'easeOutExpo',
    });
  }, [activeCategory]);

  return (
    <section id="field-work" className="section">
      <div className="container">
        <div className="section__header">
          <div className="section__eyebrow">{copy.fieldWork.eyebrow}</div>
          <h2 className="section__title">{copy.fieldWork.title}</h2>
          <p className="section__subtitle">{copy.fieldWork.subtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Portfolio categories">
          {FIELD_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label[lang]}</span>
                <span className="filter-pill__count">{counts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        <div className="gallery-hint">
          <ZoomIn size={15} color="#38bdf8" />
          <span>{copy.fieldWork.zoomHint}</span>
        </div>

        <div ref={gridRef} className="field-grid">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              className="project-card"
              role="button"
              tabIndex={0}
              options={{ max: 6, speed: 400, glare: true, 'max-glare': 0.14 }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
            >
              <div className="project-card__media">
                <img
                  src={project.photos[0].src}
                  alt={project.title}
                  loading="lazy"
                  className="project-card__img"
                />
                <div className="project-card__scanline" />
                <div className="project-card__overlay" />
                <div className="project-card__badges">
                  <span className="badge-cat">{project.category}</span>
                  <span className="badge-photos">
                    <Images size={12} />
                    <span>
                      {project.photos.length} {copy.fieldWork.photosLabel}
                    </span>
                  </span>
                </div>
              </div>

              <div className="project-card__body">
                <div className="project-card__tag">{project.tag}</div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary[lang]}</p>
                <div className="project-card__footer">
                  <span>{copy.fieldWork.inspectBtn}</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';
import TiltCard from './TiltCard';

export default function MetricsBand({ metrics }) {
  const bandRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return undefined;

    const runCountUp = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const valueNodes = el.querySelectorAll('[data-target]');
      valueNodes.forEach((node) => {
        const target = Number(node.getAttribute('data-target') || 0);
        const suffix = node.getAttribute('data-suffix') || '';
        const counter = { val: 0 };

        anime({
          targets: counter,
          val: target,
          round: 1,
          duration: 1500,
          easing: 'easeOutExpo',
          update: () => {
            node.textContent = `${counter.val.toLocaleString('en-US')}${suffix}`;
          },
        });
      });
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasAnimated.current = true;
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={bandRef} className="metrics-band" aria-label="Key Performance Metrics">
      <div className="container metrics-grid">
        {metrics.map((item) => (
          <TiltCard
            key={item.label}
            className="metric-card"
            options={{ max: 6, scale: 1.02 }}
          >
            <div
              className="metric-card__value"
              data-target={item.value}
              data-suffix={item.suffix}
            >
              {`${item.value.toLocaleString('en-US')}${item.suffix}`}
            </div>
            <div className="metric-card__label">{item.label}</div>
            <div className="metric-card__sub">{item.sub}</div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

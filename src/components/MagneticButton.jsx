import { useRef } from 'react';
import anime from 'animejs/lib/anime.es.js';

export default function MagneticButton({
  as: Tag = 'button',
  children,
  className = '',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * strength;
    const relY = (e.clientY - rect.top - rect.height / 2) * strength;

    anime.remove(node);
    anime({
      targets: node,
      translateX: relX,
      translateY: relY,
      duration: 240,
      easing: 'easeOutQuad',
    });
  };

  const handleMouseLeave = () => {
    const node = ref.current;
    if (!node) return;
    anime.remove(node);
    anime({
      targets: node,
      translateX: 0,
      translateY: 0,
      duration: 520,
      easing: 'easeOutElastic(1, .5)',
    });
  };

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </Tag>
  );
}

import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

export default function TiltCard({
  children,
  className = '',
  options = {},
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const node = cardRef.current;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!node || !isFinePointer || prefersReduced) return undefined;

    VanillaTilt.init(node, {
      max: 7,
      speed: 420,
      glare: true,
      'max-glare': 0.14,
      scale: 1.015,
      perspective: 1100,
      ...options,
    });

    return () => {
      node.vanillaTilt?.destroy?.();
    };
  }, [options]);

  return (
    <div ref={cardRef} className={className} onClick={onClick} {...rest}>
      {children}
    </div>
  );
}

import { useEffect, useRef } from 'react';

export default function ParallaxBackdrop() {
  const canvasRef = useRef(null);
  const orbitOuterRef = useRef(null);
  const orbitInnerRef = useRef(null);
  const glowTopRef = useRef(null);
  const glowBottomRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId = null;

    const stars = Array.from({ length: 95 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      alpha: 0.2 + Math.random() * 0.55,
      speed: 0.004 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      depth: 0.3 + Math.random() * 0.8,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const renderFrame = (time) => {
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Parallax twinkling starfield
      const t = time * 0.001;
      stars.forEach((star) => {
        const px = ((star.x * width + mouseX * 18 * star.depth) % width + width) % width;
        const rawY = star.y * height - scrollY * 0.08 * star.depth + mouseY * 14 * star.depth;
        const py = ((rawY % height) + height) % height;
        const twinkle = 0.65 + 0.35 * Math.sin(t * (star.speed * 180) + star.phase);

        ctx.beginPath();
        ctx.arc(px, py, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 214, 255, ${star.alpha * twinkle})`;
        ctx.fill();
      });

      // Update DOM parallax depth layers
      if (orbitOuterRef.current) {
        orbitOuterRef.current.style.transform = `translate3d(${mouseX * -14}px, ${scrollY * -0.07 + mouseY * -10}px, 0)`;
      }
      if (orbitInnerRef.current) {
        orbitInnerRef.current.style.transform = `translate3d(${mouseX * 12}px, ${scrollY * -0.11 + mouseY * 10}px, 0)`;
      }
      if (glowTopRef.current) {
        glowTopRef.current.style.transform = `translate3d(${mouseX * 22}px, ${scrollY * -0.13 + mouseY * 18}px, 0)`;
      }
      if (glowBottomRef.current) {
        glowBottomRef.current.style.transform = `translate3d(${mouseX * -18}px, ${scrollY * -0.06 + mouseY * -14}px, 0)`;
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="parallax-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="backdrop-canvas" />
      <div ref={orbitOuterRef} className="backdrop-orbit-wrap">
        <div className="backdrop-orbit backdrop-orbit--outer" />
      </div>
      <div ref={orbitInnerRef} className="backdrop-orbit-wrap">
        <div className="backdrop-orbit backdrop-orbit--inner" />
      </div>
      <div ref={glowTopRef} className="backdrop-orb backdrop-orb--blue" />
      <div ref={glowBottomRef} className="backdrop-orb backdrop-orb--deep" />
    </div>
  );
}

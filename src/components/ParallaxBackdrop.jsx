import { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const smooth = (x) => {
  const v = clamp(x, 0, 1);
  return v * v * (3 - 2 * v);
};

// Width profile along a beam (k: 0 = focal apex, 1 = far tip).
// Thin at the apex, swells quickly into a "flare", then tapers away like a comet tail.
const profile = (k, e) => (0.25 + 0.75 * smooth(k / 0.14)) * Math.pow(1 - k, e);

const SAMPLES = 48;

// f: horizontal reach of the tip (-1 left … 1 right, relative to the cone half-width)
// s: which side the beam bows toward (-1 left, 1 right, 0 none)
const BEAMS = [
  { f: -1, s: -1, power: 0.95, bow: 0.075, phase: 0.0, period: 7.5, offset: 1.2, main: true },
  { f: 1, s: 1, power: 0.95, bow: 0.075, phase: 2.1, period: 6.8, offset: 3.6, main: true },
  { f: 0, s: 0, power: 1.1, bow: 0, phase: 4.0, period: 6.0, offset: 0, main: true },
  { f: -0.52, s: -1, power: 0.36, bow: 0.05, phase: 1.0, period: 0, offset: 0, main: false },
  { f: 0.52, s: 1, power: 0.36, bow: 0.05, phase: 3.0, period: 0, offset: 0, main: false },
];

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
    let dpr = 1;
    let scrollY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId = null;

    // ---------- Starfield (depth layers, a few warm-tinted) ----------
    const stars = Array.from({ length: 120 }, () => {
      const depth = 0.25 + Math.random() * 0.9;
      return {
        x: Math.random(),
        y: Math.random(),
        r: 0.4 + depth * 0.9 + Math.random() * 0.5,
        alpha: 0.18 + Math.random() * 0.5,
        speed: 0.6 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        depth,
        warm: Math.random() < 0.08,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const maxDpr = width < 768 ? 1.5 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Filled tapered ribbon along sampled points [i0..i1]; halfW(q) gives half-width at a point.
    const ribbon = (pts, i0, i1, halfW, fill) => {
      ctx.beginPath();
      for (let i = i0; i <= i1; i += 1) {
        const q = pts[i];
        const w = halfW(q);
        const x = q.x + q.nx * w;
        const y = q.y + q.ny * w;
        if (i === i0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = i1; i >= i0; i -= 1) {
        const q = pts[i];
        const w = halfW(q);
        ctx.lineTo(q.x - q.nx * w, q.y - q.ny * w);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const linear = (a, b, stops) => {
      const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      stops.forEach(([o, c]) => g.addColorStop(o, c));
      return g;
    };

    // ---------- Beam flare cone ----------
    const drawBeams = (t) => {
      const fade = clamp(1 - scrollY / (height * 1.15), 0.16, 1);
      const pulse = 0.94 + 0.06 * Math.sin(t * 1.4);

      const fx = width * 0.5 + mouseX * 14;
      const fy = height * 0.86 + mouseY * 6 - Math.min(scrollY * 0.22, height * 0.22);
      const L = fy + 60;
      const topY = fy - L;
      const tilt = mouseX * 30; // tips swing more than the apex => pivot feel
      const tan = clamp((width / (2 * L)) * 0.92, 0.28, 0.66);
      const breathe = Math.sin(t * 0.5) * L * 0.005;
      const ref = clamp(L / 800, 0.6, 1.4);
      const apex = { x: fx, y: fy };

      // Build each beam as a curved (quadratic Bezier) path with a travelling whip wave
      const built = BEAMS.map((d) => {
        const end = {
          x: fx + d.f * tan * L + d.f * breathe + tilt * (d.f === 0 ? 0.6 : 1),
          y: topY,
        };
        const dx = end.x - fx;
        const dy = end.y - fy;
        const len = Math.hypot(dx, dy);
        const nx = -dy / len;
        const ny = dx / len;

        const sway = Math.sin(t * 0.55 + d.phase) * L * 0.012;
        const bowOut = d.s * d.bow * len; // outward bow => bell / trumpet flare
        const ctrl = {
          x: (fx + end.x) / 2 + nx * bowOut + sway + mouseX * L * 0.035 * (d.main ? 1 : 0.6),
          y: (fy + end.y) / 2 + ny * bowOut,
        };

        const pts = [];
        for (let i = 0; i <= SAMPLES; i += 1) {
          const k = i / SAMPLES;
          const u = 1 - k;
          pts.push({
            x: u * u * fx + 2 * u * k * ctrl.x + k * k * end.x,
            y: u * u * fy + 2 * u * k * ctrl.y + k * k * end.y,
            k,
            nx: 0,
            ny: 1,
          });
        }

        let lastNx = 0;
        let lastNy = 1;
        for (let i = 0; i <= SAMPLES; i += 1) {
          const a = pts[Math.max(i - 1, 0)];
          const b = pts[Math.min(i + 1, SAMPLES)];
          const tx = b.x - a.x;
          const ty = b.y - a.y;
          const l = Math.hypot(tx, ty);
          if (l > 1e-4) {
            lastNx = -ty / l;
            lastNy = tx / l;
          }
          const q = pts[i];
          q.nx = lastNx;
          q.ny = lastNy;
          // gentle wave that grows toward the far tip: flexible, never rigid
          const wob = Math.sin(t * 1.8 - q.k * 6 + d.phase) * L * 0.01 * Math.pow(q.k, 1.4);
          q.x += lastNx * wob;
          q.y += lastNy * wob;
        }

        return { d, end, ctrl, pts };
      });

      const left = built[0];
      const right = built[1];
      const center = built[2];

      // 1) Volumetric cone: bounded by the two curved edge beams
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(left.ctrl.x, left.ctrl.y, left.end.x, left.end.y);
      ctx.lineTo(right.end.x, right.end.y);
      ctx.quadraticCurveTo(right.ctrl.x, right.ctrl.y, fx, fy);
      ctx.closePath();
      ctx.clip();

      const cone = ctx.createRadialGradient(fx, fy, 4, fx, fy, L * 1.02);
      cone.addColorStop(0, `rgba(70, 120, 255, ${0.42 * fade * pulse})`);
      cone.addColorStop(0.3, `rgba(36, 70, 200, ${0.22 * fade})`);
      cone.addColorStop(0.7, `rgba(20, 38, 130, ${0.08 * fade})`);
      cone.addColorStop(1, 'rgba(10, 18, 60, 0)');
      ctx.fillStyle = cone;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 2) Central shaft: soft light column that widens as it recedes
      ribbon(
        center.pts,
        0,
        SAMPLES,
        (q) => ref * 120 * Math.pow(q.k, 0.85) * (1 - q.k * 0.35),
        linear(apex, center.end, [
          [0, `rgba(120, 170, 255, ${0.2 * fade})`],
          [0.6, `rgba(60, 100, 230, ${0.06 * fade})`],
          [1, 'rgba(30, 50, 160, 0)'],
        ])
      );

      // 3) The beams: halo + glow + crisp core, all as tapered curved ribbons
      const layers = [
        { w: 22, e: 1.2, m: 0.16 },
        { w: 7, e: 1.0, m: 0.45 },
        { w: 1.7, e: 0.6, m: 1 },
      ];

      built.forEach(({ d, end, pts }) => {
        layers.forEach((layer) => {
          const m = fade * d.power * layer.m;
          ribbon(
            pts,
            0,
            SAMPLES,
            (q) => ref * layer.w * profile(q.k, layer.e),
            linear(apex, end, [
              [0, `rgba(190, 218, 255, ${0.95 * m})`],
              [0.22, `rgba(96, 150, 255, ${0.6 * m})`],
              [0.65, `rgba(46, 86, 225, ${0.22 * m})`],
              [1, 'rgba(20, 40, 140, 0)'],
            ])
          );
        });
      });

      // 4) Light pulses travelling from far (tip) to near (focal point), accelerating
      let flash = 0;
      if (!prefersReduced) {
        built.forEach(({ d, pts }) => {
          if (!d.main) return;
          const raw = ((t + d.offset) % d.period) / d.period;
          const active = 0.55;
          if (raw > active) return;
          const u = raw / active;

          const kHead = 1 - Math.pow(u, 1.8); // leading edge, nearer the apex
          const kTail = Math.min(kHead + 0.3 * (0.45 + 0.55 * u), 1);
          const i0 = Math.floor(kHead * SAMPLES);
          const i1 = Math.ceil(kTail * SAMPLES);
          if (i1 - i0 < 2) return;

          const env = Math.min(u / 0.12, 1) * Math.min((1 - u) / 0.1, 1);
          const a = fade * env * (0.3 + 0.7 * u) * d.power;
          const grow = 0.7 + 1.3 * u; // gets bigger as it approaches
          const lead = pts[i0];
          const tail = pts[i1];

          [
            { w: 10, e: 0.8, m: 0.35 },
            { w: 2.2, e: 0.6, m: 1 },
          ].forEach((layer) => {
            ribbon(
              pts,
              i0,
              i1,
              (q) => ref * layer.w * grow * profile(q.k, layer.e),
              linear(lead, tail, [
                [0, 'rgba(235, 244, 255, 0)'],
                [0.16, `rgba(235, 244, 255, ${0.9 * a * layer.m})`],
                [0.45, `rgba(140, 185, 255, ${0.4 * a * layer.m})`],
                [1, 'rgba(80, 120, 240, 0)'],
              ])
            );
          });

          flash += Math.max(0, 1 - Math.abs(u - 0.97) / 0.06) * 0.6;
        });
      }

      // 5) Focal point: halo, hot core, lens streak (brightens as a pulse arrives)
      const boost = 1 + clamp(flash, 0, 1) * 0.35;
      const halo = ctx.createRadialGradient(fx, fy, 2, fx, fy, 320);
      halo.addColorStop(0, `rgba(205, 228, 255, ${0.5 * fade * pulse * boost})`);
      halo.addColorStop(0.1, `rgba(120, 170, 255, ${0.32 * fade * boost})`);
      halo.addColorStop(0.35, `rgba(44, 82, 220, ${0.14 * fade})`);
      halo.addColorStop(1, 'rgba(10, 20, 80, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(fx, fy, 320, 0, Math.PI * 2);
      ctx.fill();

      const streak = ctx.createLinearGradient(fx - 220, 0, fx + 220, 0);
      streak.addColorStop(0, 'rgba(120, 170, 255, 0)');
      streak.addColorStop(0.5, `rgba(180, 210, 255, ${0.4 * fade * boost})`);
      streak.addColorStop(1, 'rgba(120, 170, 255, 0)');
      ctx.fillStyle = streak;
      ctx.fillRect(fx - 220, fy - 0.75, 440, 1.5);

      ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * clamp(fade * 1.4, 0, 1)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 3.4, 0, Math.PI * 2);
      ctx.fill();
    };

    // ---------- Starfield ----------
    const drawStars = (t) => {
      stars.forEach((s) => {
        const px = (((s.x * width + mouseX * 20 * s.depth) % width) + width) % width;
        const rawY = s.y * height - scrollY * 0.09 * s.depth + mouseY * 14 * s.depth;
        const py = ((rawY % height) + height) % height;
        const twinkle = 0.7 + 0.3 * Math.sin(t * s.speed + s.phase);
        const rgb = s.warm ? '255, 232, 205' : '190, 214, 255';

        ctx.fillStyle = `rgba(${rgb}, ${s.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const renderFrame = (time) => {
      const t = time * 0.001;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      drawStars(t);
      drawBeams(t);

      ctx.globalCompositeOperation = 'source-over';

      // DOM depth layers
      if (orbitOuterRef.current) {
        orbitOuterRef.current.style.transform = `translate3d(${mouseX * -14}px, ${scrollY * -0.07 + mouseY * -8}px, 0)`;
      }
      if (orbitInnerRef.current) {
        orbitInnerRef.current.style.transform = `translate3d(${mouseX * 12}px, ${scrollY * -0.12 + mouseY * 8}px, 0)`;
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

    const start = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(renderFrame);
    };

    const onResize = () => {
      resize();
      if (prefersReduced) start();
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (prefersReduced) start();
    };
    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!prefersReduced) {
        start();
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    start();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="parallax-backdrop" aria-hidden="true">
      <div ref={glowTopRef} className="backdrop-orb backdrop-orb--blue" />
      <div ref={glowBottomRef} className="backdrop-orb backdrop-orb--deep" />
      <div ref={orbitOuterRef} className="backdrop-orbit-wrap">
        <div className="backdrop-orbit backdrop-orbit--outer" />
      </div>
      <div ref={orbitInnerRef} className="backdrop-orbit-wrap">
        <div className="backdrop-orbit backdrop-orbit--inner" />
      </div>
      <canvas ref={canvasRef} className="backdrop-canvas" />
    </div>
  );
}

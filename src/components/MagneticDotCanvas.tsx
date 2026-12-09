import React, { useEffect, useRef } from 'react';

interface DotNode {
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  driftAngle: number;
  driftSpeed: number;
  driftRadius: number;
  springK: number;
  damping: number;
  repelScale: number;
  radius: number;
  isSoftRose: boolean;
  baseAlpha: number;
  fadePhase: number;
  fadeSpeed: number;
  appearProgress: number;
  appearSpeed: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const MagneticDotCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let dots: DotNode[] = [];
    const ripples: Ripple[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };

    const buildSparseDots = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Large spacing for significantly fewer, airy dots
      const spacing = width < 640 ? 125 : 155;
      const cols = Math.max(2, Math.floor(width / spacing));
      const rows = Math.max(2, Math.floor(height / spacing));
      const cellW = width / cols;
      const cellH = height / rows;

      const nextDots: DotNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Leave some cells intentionally empty for organic sparsity
          if (Math.random() < 0.18) continue;

          const jitterX = (0.18 + Math.random() * 0.64) * cellW;
          const jitterY = (0.18 + Math.random() * 0.64) * cellH;
          const ax = c * cellW + jitterX;
          const ay = r * cellH + jitterY;

          nextDots.push({
            anchorX: ax,
            anchorY: ay,
            x: ax,
            y: ay,
            vx: 0,
            vy: 0,
            driftAngle: Math.random() * Math.PI * 2,
            driftSpeed: 0.004 + Math.random() * 0.012,
            driftRadius: 10 + Math.random() * 22,
            springK: 0.025 + Math.random() * 0.055,
            damping: 0.84 + Math.random() * 0.07,
            repelScale: 0.7 + Math.random() * 0.85,
            radius: 1.5 + Math.random() * 1.4,
            isSoftRose: Math.random() < 0.4,
            baseAlpha: 0.09 + Math.random() * 0.1,
            fadePhase: Math.random() * Math.PI * 2,
            fadeSpeed: 0.008 + Math.random() * 0.018,
            // Negative initial progress acts as randomized staggered delay before appearing
            appearProgress: -Math.random() * 1.4,
            appearSpeed: 0.008 + Math.random() * 0.02,
          });
        }
      }
      dots = nextDots;
    };

    const drawStaticDots = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        ctx.beginPath();
        ctx.arc(dot.anchorX, dot.anchorY, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.isSoftRose
          ? `rgba(217, 92, 134, ${(dot.baseAlpha * 0.9).toFixed(3)})`
          : `rgba(194, 53, 100, ${(dot.baseAlpha * 0.9).toFixed(3)})`;
        ctx.fill();
      }
    };

    let rafId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth spotlight interpolation
      if (pointer.active) {
        if (pointer.smoothX < -5000) {
          pointer.smoothX = pointer.x;
          pointer.smoothY = pointer.y;
        } else {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.16;
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.16;
        }
      }

      // 1. Cursor Spotlight (subtle radial luminous aura)
      if (pointer.active) {
        const spotlightRadius = 250;
        const grad = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          spotlightRadius
        );
        grad.addColorStop(0, 'rgba(217, 92, 134, 0.11)');
        grad.addColorStop(0.45, 'rgba(194, 53, 100, 0.065)');
        grad.addColorStop(1, 'rgba(252, 236, 241, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, spotlightRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Click Ripples (soft expanding concentric rings)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 4.6;
        rp.alpha = Math.max(0, 1 - rp.radius / rp.maxRadius);

        if (rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(194, 53, 100, ${(rp.alpha * 0.28).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        if (rp.radius > 16) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(217, 92, 134, ${(rp.alpha * 0.22).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 3. Individual Drift + Magnetic Repulsion + Spring Physics + Proximity Tracking
      const repulsionRadius = 155;
      const connectionRadius = 210;
      const nearbyDots: { dot: DotNode; dist: number; visibility: number }[] = [];

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Staggered random appearance + gentle breathing transparency
        if (dot.appearProgress < 1) {
          dot.appearProgress = Math.min(1, dot.appearProgress + dot.appearSpeed);
        }
        dot.fadePhase += dot.fadeSpeed;

        const appearAlpha = Math.max(0, dot.appearProgress);
        const pulse = 0.55 + 0.45 * Math.sin(dot.fadePhase);
        const visibility = appearAlpha * pulse;

        // Ambient independent drift around anchor
        dot.driftAngle += dot.driftSpeed;
        const targetX = dot.anchorX + Math.cos(dot.driftAngle) * dot.driftRadius;
        const targetY = dot.anchorY + Math.sin(dot.driftAngle * 0.85) * dot.driftRadius;

        // Magnetic repulsion from cursor
        if (pointer.active && appearAlpha > 0.1) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < repulsionRadius && dist > 0.001) {
            const strength = (1 - dist / repulsionRadius) * 4.2 * dot.repelScale;
            dot.vx += (dx / dist) * strength;
            dot.vy += (dy / dist) * strength;
          }

          if (dist < connectionRadius) {
            nearbyDots.push({ dot, dist, visibility });
          }
        }

        // Gentle ripple wave impulse
        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const rdx = dot.x - rp.x;
          const rdy = dot.y - rp.y;
          const rDist = Math.hypot(rdx, rdy);
          const band = Math.abs(rDist - rp.radius);
          if (band < 30 && rDist > 0.001) {
            const waveForce = (1 - band / 30) * rp.alpha * 1.5 * dot.repelScale;
            dot.vx += (rdx / rDist) * waveForce;
            dot.vy += (rdy / rDist) * waveForce;
          }
        }

        // Hooke's law spring return to drifting anchor at individual speed
        const sx = (targetX - dot.x) * dot.springK;
        const sy = (targetY - dot.y) * dot.springK;
        dot.vx = (dot.vx + sx) * dot.damping;
        dot.vy = (dot.vy + sy) * dot.damping;
        dot.x += dot.vx;
        dot.y += dot.vy;
      }

      // 4. Constellation Proximity Lines (soft & translucent)
      if (pointer.active && nearbyDots.length > 0) {
        nearbyDots.sort((a, b) => a.dist - b.dist);
        const maxLinked = nearbyDots.slice(0, 7);

        for (let i = 0; i < maxLinked.length; i++) {
          const { dot, dist, visibility } = maxLinked[i];
          if (visibility < 0.05) continue;

          const alpha = (1 - dist / connectionRadius) * 0.24 * visibility;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(dot.x, dot.y);
          ctx.strokeStyle = dot.isSoftRose
            ? `rgba(217, 92, 134, ${alpha.toFixed(3)})`
            : `rgba(194, 53, 100, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.95;
          ctx.stroke();

          // Subtle node-to-node links
          for (let j = i + 1; j < maxLinked.length; j++) {
            const other = maxLinked[j].dot;
            const pairDist = Math.hypot(dot.x - other.x, dot.y - other.y);
            if (pairDist < 190) {
              const pairAlpha = (1 - pairDist / 190) * 0.14 * visibility;
              ctx.beginPath();
              ctx.moveTo(dot.x, dot.y);
              ctx.lineTo(other.x, other.y);
              ctx.strokeStyle = `rgba(217, 92, 134, ${pairAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
      }

      // 5. Draw Sparse Translucent Dots
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        const appearAlpha = Math.max(0, dot.appearProgress);
        if (appearAlpha <= 0.01) continue;

        const pulse = 0.55 + 0.45 * Math.sin(dot.fadePhase);
        let extraGlow = 0;
        if (pointer.active) {
          const d = Math.hypot(dot.x - pointer.x, dot.y - pointer.y);
          if (d < connectionRadius) {
            extraGlow = (1 - d / connectionRadius) * 0.2;
          }
        }

        const finalAlpha = Math.min(0.45, (dot.baseAlpha * pulse + extraGlow) * appearAlpha);
        const radius = dot.radius + extraGlow * 2.2;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.isSoftRose
          ? `rgba(217, 92, 134, ${finalAlpha.toFixed(3)})`
          : `rgba(194, 53, 100, ${finalAlpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 210,
        alpha: 1,
      });
    };

    const handleResize = () => {
      buildSparseDots();
      if (prefersReducedMotion) {
        drawStaticDots();
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        drawStaticDots();
      } else {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    buildSparseDots();
    if (prefersReducedMotion) {
      drawStaticDots();
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

import { useEffect, useRef } from 'react';
import { cn } from '../../utils/cn';

/**
 * Interactive retina-aware HTML5 Canvas network constellation with subtle moving packets.
 * Automatically respects prefers-reduced-motion by rendering a crisp static diagram.
 */
export function NetworkCanvas({
  className,
  variant = 'dark',
  nodeCount = 26,
  maxDistance = 165,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let frameId = null;
    let pointer = { x: -1000, y: -1000 };

    const palette =
      variant === 'dark'
        ? {
            node: 'rgba(245, 244, 240, 0.72)',
            nodeGold: 'rgba(212, 185, 130, 0.92)',
            nodeRing: 'rgba(212, 185, 130, 0.22)',
            edge: 'rgba(245, 244, 240, 0.13)',
            edgeGold: 'rgba(212, 185, 130, 0.30)',
            packetGold: '#D4B982',
            packetCyan: '#5FB8C2',
            packetBlue: '#6FA3D4',
          }
        : {
            node: 'rgba(23, 23, 23, 0.55)',
            nodeGold: 'rgba(143, 117, 71, 0.88)',
            nodeRing: 'rgba(181, 154, 106, 0.2)',
            edge: 'rgba(23, 23, 23, 0.10)',
            edgeGold: 'rgba(181, 154, 106, 0.28)',
            packetGold: '#B59A6A',
            packetCyan: '#246F78',
            packetBlue: '#2F5E8C',
          };

    // Seeded deterministic PRNG for clean balanced composition
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: 0.08 + rand() * 0.84,
      y: 0.08 + rand() * 0.84,
      vx: (rand() - 0.5) * 0.00028,
      vy: (rand() - 0.5) * 0.00028,
      r: i % 5 === 0 ? 3.8 : 2.3 + rand() * 1.1,
      isAccent: i % 4 === 0,
      phase: rand() * Math.PI * 2,
    }));

    const packets = Array.from({ length: Math.max(6, Math.floor(nodeCount / 3)) }, (_, i) => ({
      from: i % nodeCount,
      to: (i * 3 + 2) % nodeCount,
      t: rand(),
      speed: 0.0038 + rand() * 0.0036,
      colorKey: i % 3 === 0 ? 'packetGold' : i % 3 === 1 ? 'packetCyan' : 'packetBlue',
    }));

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      const positions = nodes.map((n) => ({
        x: n.x * width,
        y: n.y * height,
        r: n.r,
        isAccent: n.isAccent,
        phase: n.phase,
      }));

      // Edges
      const edges = [];
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const dx = positions[i].x - positions[j].x;
          const dy = positions[i].y - positions[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDistance) {
            edges.push({ a: i, b: j, dist });
            const alpha = Math.max(0, 1 - dist / maxDistance);
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.strokeStyle =
              positions[i].isAccent || positions[j].isAccent ? palette.edgeGold : palette.edge;
            ctx.globalAlpha = Math.min(1, alpha * 0.95);
            ctx.lineWidth = positions[i].isAccent && positions[j].isAccent ? 1.2 : 0.85;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      // Packets moving across active edges
      if (edges.length > 0) {
        packets.forEach((p, idx) => {
          const edge = edges[idx % edges.length];
          const pA = positions[edge.a];
          const pB = positions[edge.b];
          const px = pA.x + (pB.x - pA.x) * p.t;
          const py = pA.y + (pB.y - pA.y) * p.t;

          // Subtle trailing line
          const tailT = Math.max(0, p.t - 0.14);
          const tx = pA.x + (pB.x - pA.x) * tailT;
          const ty = pA.y + (pB.y - pA.y) * tailT;
          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, 'transparent');
          grad.addColorStop(1, palette[p.colorKey]);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(px, py, 2.7, 0, Math.PI * 2);
          ctx.fillStyle = palette[p.colorKey];
          ctx.fill();

          if (!prefersReducedMotion) {
            p.t += p.speed;
            if (p.t >= 1) p.t = 0;
          }
        });
      }

      // Nodes
      positions.forEach((n) => {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const nearPointer = Math.hypot(dx, dy) < 110;
        const pulse = prefersReducedMotion ? 0 : Math.sin(time * 0.0018 + n.phase) * 1.4;

        if (n.isAccent || nearPointer) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 6 + pulse, 0, Math.PI * 2);
          ctx.strokeStyle = palette.nodeRing;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + (nearPointer ? 1.2 : 0), 0, Math.PI * 2);
        ctx.fillStyle = n.isAccent ? palette.nodeGold : palette.node;
        ctx.fill();
      });
    }

    function tick(time) {
      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.05 || n.x > 0.95) n.vx *= -1;
          if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
        }
      }
      drawFrame(time);
      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    function handlePointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }

    function handlePointerLeave() {
      pointer.x = -1000;
      pointer.y = -1000;
    }

    resize();
    drawFrame(0);
    if (!prefersReducedMotion) {
      frameId = window.requestAnimationFrame(tick);
    }

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [variant, nodeCount, maxDistance]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('block h-full w-full pointer-events-auto', className)}
    />
  );
}

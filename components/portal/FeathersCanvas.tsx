"use client";

import { useEffect, useRef } from "react";

type Feather = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  phase: number;
  alpha: number;
  kind: "cream" | "red";
};

export default function FeathersCanvas({
  active,
  light = false,
}: {
  active: boolean;
  light?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);
  const lightRef = useRef(light);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    lightRef.current = light;
  }, [light]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let feathers: Feather[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: 0, y: 0, has: false };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kinds: ("cream" | "red")[] = ["cream", "cream", "red", "red"];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(9, Math.min(16, Math.round(w / 70)));
      feathers = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: 0.18 + Math.random() * 0.35,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.012,
        size: 14 + Math.random() * 16,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.4,
        kind: kinds[i % kinds.length],
      }));

      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      const isActive = activeRef.current;
      ctx.clearRect(0, 0, w, h);

      for (const f of feathers) {
        const speed = isActive ? 2 : 0.55;
        f.x += f.vx * speed + Math.sin(time * 0.0009 + f.phase) * (isActive ? 0.9 : 0.35);
        f.y += f.vy * speed;
        f.rot += f.vr * speed;

        if (isActive && pointer.has) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 200 && d > 0.1) {
            const force = (1 - d / 200) * 1.2;
            f.x += (dx / d) * force;
            f.y += (dy / d) * force;
          }
        }

        if (f.y > h + f.size) {
          f.y = -f.size;
          f.x = Math.random() * w;
        }
        if (f.x < -f.size) f.x = w + f.size;
        if (f.x > w + f.size) f.x = -f.size;

        const sway = Math.sin(time * 0.001 + f.phase) * 0.3;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot + sway);
        ctx.globalAlpha = f.alpha;
        const s = f.size;

        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.5, -s * 0.7, s * 0.55, s * 0.45, s * 0.16, s * 0.82);
        ctx.quadraticCurveTo(s * 0.06, s * 0.94, 0, s);
        ctx.bezierCurveTo(-s * 0.16, s * 0.9, -s * 0.6, s * 0.45, -s * 0.52, -s * 0.25);
        ctx.bezierCurveTo(-s * 0.46, -s * 0.72, -s * 0.2, -s * 0.95, 0, -s);
        ctx.closePath();
        const isLight = lightRef.current;
        ctx.fillStyle =
          f.kind === "red"
            ? isLight
              ? "rgba(155, 28, 28, 0.72)"
              : "rgba(192, 57, 43, 0.7)"
            : isLight
              ? "rgba(82, 68, 54, 0.55)"
              : "rgba(232, 220, 200, 0.85)";
        ctx.fill();

        ctx.strokeStyle = "rgba(11, 10, 9, 0.16)";
        ctx.lineWidth = Math.max(0.6, s * 0.02);
        for (let k = -3; k <= 3; k++) {
          const yy = k * s * 0.2;
          const len = s * 0.42 * (1 - Math.abs(k) / 5);
          ctx.beginPath();
          ctx.moveTo(0, yy);
          ctx.lineTo(len, yy - s * 0.14);
          ctx.moveTo(0, yy);
          ctx.lineTo(-len, yy - s * 0.14);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(0, -s * 0.98);
        ctx.lineTo(0, s * 1.2);
        ctx.strokeStyle = "rgba(11, 10, 9, 0.4)";
        ctx.lineWidth = Math.max(1, s * 0.055);
        ctx.stroke();

        ctx.restore();
      }
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.has = true;
    };
    const onLeave = () => {
      pointer.has = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerleave", onLeave, { passive: true });

    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

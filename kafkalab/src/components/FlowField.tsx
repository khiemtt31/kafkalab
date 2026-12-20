"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  length: number;
  width: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface PointerState {
  x: number;
  y: number;
  active: boolean;
}

const PALETTE = [
  "#ef4444",
  "#dc2626",
  "#f87171",
  "#b91c1c",
  "#991b1b",
  "#7f1d1d",
];

function createParticle(width: number, height: number, randomAge = false): Particle {
  const maxLife = 220 + Math.random() * 240;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: 0,
    vy: 0,
    speed: 0.45 + Math.random() * 0.75,
    length: 6 + Math.random() * 9,
    width: 1.4 + Math.random() * 0.9,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    alpha: 0.28 + Math.random() * 0.42,
    life: randomAge ? Math.random() * maxLife : 0,
    maxLife,
  };
}

function sampleFieldAngle(
  x: number,
  y: number,
  time: number,
  pointer: PointerState,
): number {
  const nx = x * 0.0022;
  const ny = y * 0.0022;
  const baseAngle =
    Math.sin(nx + time * 0.18) * 1.45 +
    Math.cos(ny - time * 0.14) * 1.35 +
    Math.sin((nx + ny) * 0.85 + time * 0.1) * 0.9;

  if (!pointer.active) {
    return baseAngle;
  }

  const dx = x - pointer.x;
  const dy = y - pointer.y;
  const distSq = dx * dx + dy * dy;
  const radius = 190;

  if (distSq >= radius * radius || distSq < 1) {
    return baseAngle;
  }

  const dist = Math.sqrt(distSq);
  const falloff = 1 - dist / radius;
  const swirlAngle = Math.atan2(dy, dx) + Math.PI * 0.42;
  return baseAngle + Math.sin(swirlAngle - baseAngle) * falloff * 1.45;
}

/**
 * Interactive full-viewport particle flowfield canvas inspired by Antigravity.
 */
export function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let time = 0;

    const pointer: PointerState = { x: 0, y: 0, active: false };

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(220, Math.max(70, Math.floor((width * height) / 7200)));
      particles = Array.from({ length: targetCount }, () =>
        createParticle(width, height, true),
      );
    };

    const drawFrame = (stepParticles: boolean) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const angle = sampleFieldAngle(p.x, p.y, time, pointer);
        const targetVx = Math.cos(angle) * p.speed;
        const targetVy = Math.sin(angle) * p.speed;

        if (stepParticles) {
          p.vx += (targetVx - p.vx) * 0.14;
          p.vy += (targetVy - p.vy) * 0.14;
          p.x += p.vx;
          p.y += p.vy;
          p.life += 1;

          if (
            p.life >= p.maxLife ||
            p.x < -24 ||
            p.x > width + 24 ||
            p.y < -24 ||
            p.y > height + 24
          ) {
            particles[i] = createParticle(width, height, false);
            continue;
          }
        } else {
          p.vx = targetVx;
          p.vy = targetVy;
        }

        const lifeRatio = p.life / p.maxLife;
        const lifeFade = Math.sin(Math.min(1, Math.max(0, lifeRatio)) * Math.PI);
        const drawAngle = Math.atan2(p.vy, p.vx);
        const halfLen = p.length * 0.5;
        const cosA = Math.cos(drawAngle);
        const sinA = Math.sin(drawAngle);

        ctx.globalAlpha = p.alpha * (0.3 + 0.7 * lifeFade);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.width;
        ctx.beginPath();
        ctx.moveTo(p.x - cosA * halfLen, p.y - sinA * halfLen);
        ctx.lineTo(p.x + cosA * halfLen, p.y + sinA * halfLen);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      time += 0.016;
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    syncSize();
    window.addEventListener("resize", syncSize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    if (reducedMotion) {
      drawFrame(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

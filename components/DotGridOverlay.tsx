"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";

interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  speedTrigger?: number;
  shockRadius?: number;
  shockStrength?: number;
  maxSpeed?: number;
  resistance?: number;
  returnDuration?: number;
  className?: string;
}

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  activation: number;
}

const DEFAULTS: Required<Omit<DotGridProps, "className">> = {
  dotSize: 4,
  gap: 10,
  baseColor: "#ffffff",
  activeColor: "#f4205d",
  proximity: 120,
  speedTrigger: 260,
  shockRadius: 100,
  shockStrength: 5,
  maxSpeed: 1400,
  resistance: 1800,
  returnDuration: 1.5,
};

export default function DotGridOverlay({
  dotSize = DEFAULTS.dotSize,
  gap = DEFAULTS.gap,
  baseColor = DEFAULTS.baseColor,
  activeColor = DEFAULTS.activeColor,
  proximity = DEFAULTS.proximity,
  speedTrigger = DEFAULTS.speedTrigger,
  shockRadius = DEFAULTS.shockRadius,
  shockStrength = DEFAULTS.shockStrength,
  maxSpeed = DEFAULTS.maxSpeed,
  resistance = DEFAULTS.resistance,
  returnDuration = DEFAULTS.returnDuration,
  className,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dots: Dot[] = [];
    let animationFrame = 0;
    const pointer = {
      x: width / 2,
      y: height / 2,
      lastX: width / 2,
      lastY: height / 2,
      lastTime: performance.now(),
      speed: 0,
      active: false,
    };

    const toRgb = (hex: string) => {
      const raw = hex.replace("#", "");
      const bigint = parseInt(
        raw.length === 3 ? raw.replace(/(.)/g, "$1$1") : raw,
        16,
      );
      return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
      };
    };

    const baseRgb = toRgb(baseColor);
    const activeRgb = toRgb(activeColor);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const mixColor = (t: number) => {
      const clamp = Math.min(1, Math.max(0, t));
      const r = Math.round(lerp(baseRgb.r, activeRgb.r, clamp));
      const g = Math.round(lerp(baseRgb.g, activeRgb.g, clamp));
      const b = Math.round(lerp(baseRgb.b, activeRgb.b, clamp));
      return `rgb(${r}, ${g}, ${b})`;
    };

    const setupDots = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0,
      );

      dots = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const posX = offsetX + x * gap;
          const posY = offsetY + y * gap;
          dots.push({
            homeX: posX,
            homeY: posY,
            x: posX,
            y: posY,
            vx: 0,
            vy: 0,
            activation: 0,
          });
        }
      }
    };

    const limitSpeed = (vx: number, vy: number) => {
      const speed = Math.hypot(vx, vy);
      if (speed > maxSpeed) {
        const factor = maxSpeed / speed;
        return { vx: vx * factor, vy: vy * factor };
      }
      return { vx, vy };
    };

    const updatePointerSpeed = (clientX: number, clientY: number) => {
      const now = performance.now();
      const dt = Math.max(1, now - pointer.lastTime);
      const dx = clientX - pointer.lastX;
      const dy = clientY - pointer.lastY;
      pointer.speed = (Math.hypot(dx, dy) / dt) * 1000;
      pointer.lastX = clientX;
      pointer.lastY = clientY;
      pointer.lastTime = now;
    };

    const handlePointer = (clientX: number, clientY: number) => {
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.active = true;
      updatePointerSpeed(clientX, clientY);
    };

    const handleMouseMove = (event: MouseEvent) => {
      handlePointer(event.clientX, event.clientY);
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      handlePointer(touch.clientX, touch.clientY);
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      pointer.speed = 0;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const returnFactor = 1 / Math.max(0.1, returnDuration);
      const shockNow = pointer.active && pointer.speed > speedTrigger;

      for (const dot of dots) {
        const toHomeX = dot.homeX - dot.x;
        const toHomeY = dot.homeY - dot.y;
        dot.vx += (toHomeX / resistance) * 16 * returnFactor;
        dot.vy += (toHomeY / resistance) * 16 * returnFactor;

        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 0.0001;

          if (dist < proximity) {
            const influence = 1 - dist / proximity;
            const repel = influence * 0.35;
            dot.vx += (dx / dist) * repel * 20;
            dot.vy += (dy / dist) * repel * 20;
            dot.activation = Math.max(dot.activation, influence);
          } else {
            dot.activation = Math.max(0, dot.activation - 0.02);
          }

          if (shockNow && dist < shockRadius) {
            const shockForce = (1 - dist / shockRadius) * shockStrength;
            dot.vx += (dx / dist) * shockForce * 35;
            dot.vy += (dy / dist) * shockForce * 35;
            dot.activation = Math.max(dot.activation, 0.8);
          }
        } else {
          dot.activation = Math.max(0, dot.activation - 0.02);
        }

        dot.vx *= 0.92;
        dot.vy *= 0.92;

        const limited = limitSpeed(dot.vx, dot.vy);
        dot.vx = limited.vx;
        dot.vy = limited.vy;

        dot.x += dot.vx * 0.016;
        dot.y += dot.vy * 0.016;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dotSize / 2, 0, Math.PI * 2);
        ctx.fillStyle = mixColor(dot.activation);
        ctx.fill();
      }

      animationFrame = requestAnimationFrame(animate);
    };

    setupDots();
    animationFrame = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", setupDots);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", setupDots);
    };
  }, [
    activeColor,
    baseColor,
    dotSize,
    gap,
    maxSpeed,
    proximity,
    resistance,
    returnDuration,
    shockRadius,
    shockStrength,
    speedTrigger,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={clsx(
        "pointer-events-none fixed inset-0 h-full w-full",
        "z-[1] mix-blend-normal",
        className,
      )}
    />
  );
}

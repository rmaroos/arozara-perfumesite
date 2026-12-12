"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

/** Where the nozzle sits in hero-bottle.png, as a share of its width and height. */
const NOZZLE = { x: 0.48, y: 0.128 };
const MAX_DROPS = 900;

type Drop = { x: number; y: number; vx: number; vy: number; size: number; grow: number; age: number; life: number; phase: number; glint: boolean };

/** One soft-edged droplet, drawn once and stamped many times. */
function softDot(rgb: string) {
  const dot = document.createElement("canvas");
  dot.width = dot.height = 32;
  const ctx = dot.getContext("2d")!;
  const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, `rgb(${rgb})`);
  glow.addColorStop(0.35, `rgb(${rgb} / .55)`);
  glow.addColorStop(1, `rgb(${rgb} / 0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 32, 32);
  return dot;
}

/**
 * A bottle you can spray: tap for a puff, hold to keep spraying. The mist bursts out on every side.
 * The mist is drawn on a canvas across the whole hero, so it can drift past the words.
 */
export default function SprayStage({ bottle }: { bottle: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !button || !hero || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dots = [softDot("112 108 104"), softDot("150 146 142"), softDot("182 178 174")];
    let drops: Drop[] = [];
    let frame = 0;
    let last = 0;
    let holding = false;
    let burst = 0; // seconds of spray still owed
    let idle = 0;
    let visible = true;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = hero.clientWidth * dpr;
      canvas.height = hero.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nozzle = () => {
      const box = button.getBoundingClientRect();
      const base = canvas.getBoundingClientRect();
      return { x: box.left - base.left + box.width * NOZZLE.x, y: box.top - base.top + box.height * NOZZLE.y, reach: box.width };
    };

    const emit = (count: number) => {
      const { x, y, reach } = nozzle();
      for (let i = 0; i < count && drops.length < MAX_DROPS; i++) {
        const spread = Math.random() * Math.PI * 2; // every direction around the nozzle
        const speed = reach * (0.3 + Math.random() * 1.7);
        const glint = Math.random() < 0.05;
        drops.push({
          x, y,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed,
          size: glint ? 1.5 + Math.random() * 1.5 : 1 + Math.random() * 2.5,
          grow: glint ? 0 : 3 + Math.random() * 18,
          age: 0,
          life: 1.6 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          glint,
        });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const spraying = holding || burst > 0;
      // phones have less room and less power, so a lighter mist
      if (spraying) emit(Math.round(dt * (hero.clientWidth < 760 ? 380 : 800)));
      burst = Math.max(0, burst - dt);
      button.classList.toggle("spraying", spraying);

      ctx.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
      drops = drops.filter((d) => d.age < d.life);
      const drag = Math.pow(0.16, dt); // fast out of the nozzle, then hanging in the air
      for (const d of drops) {
        d.age += dt;
        // slow eddies curl the mist like vapour; and it hangs almost level as it thins
        const swirl = Math.sin(d.y * 0.018 + d.phase + d.age * 1.7) + Math.cos(d.x * 0.014 - d.age);
        d.vx = d.vx * drag + swirl * 34 * dt;
        d.vy = d.vy * drag + (Math.sin(d.x * 0.02 + d.phase) * 26 - 3) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        const t = Math.min(d.age / d.life, 1);
        if (d.glint) {
          const twinkle = Math.max(0, Math.sin(d.age * 9 + d.phase));
          const r = d.size * (1 + twinkle * 2);
          ctx.globalAlpha = (1 - t) * (0.3 + twinkle * 0.7);
          // a four-point sparkle with pinched sides
          ctx.fillStyle = "rgb(128 124 118)";
          ctx.beginPath();
          ctx.moveTo(d.x, d.y - r * 1.5);
          ctx.quadraticCurveTo(d.x, d.y, d.x + r, d.y);
          ctx.quadraticCurveTo(d.x, d.y, d.x, d.y + r * 1.5);
          ctx.quadraticCurveTo(d.x, d.y, d.x - r, d.y);
          ctx.quadraticCurveTo(d.x, d.y, d.x, d.y - r * 1.5);
          ctx.fill();
        } else {
          const r = d.size + d.grow * t;
          ctx.globalAlpha = 0.5 * (1 - t) * (1 - t * 0.3);
          ctx.drawImage(dots[Math.floor(d.phase) % dots.length], d.x - r, d.y - r, r * 2, r * 2);
        }
      }
      ctx.globalAlpha = 1;
      frame = drops.length || spraying ? requestAnimationFrame(tick) : 0;
    };

    const run = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const puff = (seconds: number) => {
      burst = Math.max(burst, seconds);
      idle = 0;
      run();
    };

    const press = (e: PointerEvent) => {
      if (e.button !== 0) return;
      holding = true;
      puff(0.3);
    };
    const release = () => (holding = false);
    const key = (e: MouseEvent) => e.detail === 0 && puff(0.6); // keyboard "click"

    button.addEventListener("pointerdown", press);
    button.addEventListener("click", key);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);

    const resize = new ResizeObserver(size);
    resize.observe(hero);
    size();
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(hero);
    // a puff on arrival, then now and then while nobody is playing with it
    const first = setTimeout(() => puff(0.7), 800);
    const timer = setInterval(() => {
      if (visible && !document.hidden && !holding && ++idle >= 5) puff(0.35);
    }, 1000);

    return () => {
      clearTimeout(first);
      clearInterval(timer);
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      button.removeEventListener("pointerdown", press);
      button.removeEventListener("click", key);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="hero-mist" aria-hidden />
      <div className="stage">
        <button ref={buttonRef} type="button" className="stage-bottle" onContextMenu={(e) => e.preventDefault()} aria-label="Spray the bottle">
          <Image src={bottle} alt="" fill preload draggable={false} sizes="(max-width: 900px) 60vw, 34vw" />
        </button>
        <p className="stage-hint" aria-hidden>Hold to spray</p>
      </div>
    </>
  );
}

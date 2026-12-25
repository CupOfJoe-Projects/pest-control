"use client";

import { useEffect, useRef } from "react";

/**
 * Light snow over the whole site. Tiny flakes drift down, and moving the mouse
 * (or a finger) through them drags the nearby ones along, like a puff of wind.
 *
 * Turn it on or off with SHOW_SNOW in content/site.ts. Nothing else to change.
 *
 * It never blocks clicks, starts after the page has loaded, stops while the tab
 * is hidden, and stays off for visitors who ask for less motion or less data.
 */

// The knobs. Sizes are in pixels, speeds in pixels per second.
const AREA_PER_FLAKE = 3200; // smaller number = more snow
const MAX_FLAKES = 500;
const FALL_SPEED = [15, 52];
const FLAKE_SIZE = [1.4, 3.6];
const SOFT_SHARE = 0.06; // share of large, blurry flakes that look close to you
const MOUSE_REACH = 130;
const MOUSE_PULL = 0.22; // how much of the mouse's speed a flake picks up
const MAX_PUSH = 260;
const SETTLE = 1.8; // higher = flakes calm down sooner

type Flake = {
  x: number;
  y: number;
  size: number;
  alpha: number;
  fall: number;
  sway: number;
  phase: number;
  /** Extra speed from the mouse. Fades away. */
  pushX: number;
  pushY: number;
  soft: boolean;
};

const between = ([min, max]: number[], t: number) => min + (max - min) * t;

function makeFlake(width: number, height: number): Flake {
  const near = Math.random() ** 2; // most flakes are far away: small, faint, slow
  const soft = Math.random() < SOFT_SHARE;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: soft ? 9 + Math.random() * 6 : between(FLAKE_SIZE, near),
    alpha: soft ? 0.2 : 0.45 + near * 0.5,
    fall: between(FALL_SPEED, near * 0.7 + Math.random() * 0.3),
    sway: 4 + Math.random() * 8,
    phase: Math.random() * Math.PI * 2,
    pushX: 0,
    pushY: 0,
    soft,
  };
}

/**
 * One flake drawn ahead of time: a plain dot with a soft edge. The icy tint reads
 * as white on the dark photo and still shows up on the cream background.
 */
function makeSprite(soft: boolean) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "rgba(196,214,232,1)");
  g.addColorStop(soft ? 0.2 : 0.55, "rgba(196,214,232,1)");
  g.addColorStop(1, "rgba(196,214,232,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData) return;

    const crisp = makeSprite(false);
    const blurry = makeSprite(true);
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const mouse = { x: 0, y: 0, vx: 0, vy: 0, at: 0 };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = flakes.slice(0, count);
      while (flakes.length < count) flakes.push(makeFlake(width, height));
    };

    const onMove = (e: PointerEvent) => {
      const dt = (e.timeStamp - mouse.at) / 1000;
      // A long gap means the pointer just arrived, so there is no speed to measure yet.
      const moving = dt > 0 && dt < 0.12;
      mouse.vx = moving ? (e.clientX - mouse.x) / dt : 0;
      mouse.vy = moving ? (e.clientY - mouse.y) / dt : 0;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.at = e.timeStamp;
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const settle = Math.exp(-SETTLE * dt);
      const gust = 1 - Math.exp(-12 * dt);
      const breeze = Math.sin(now / 7000) * 5;
      // The mouse's own speed dies out quickly once it stops.
      const mouseFade = Math.exp(-10 * dt);
      mouse.vx *= mouseFade;
      mouse.vy *= mouseFade;
      const stirring = Math.abs(mouse.vx) + Math.abs(mouse.vy) > 20;

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        if (stirring) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const distance = Math.hypot(dx, dy);
          if (distance < MOUSE_REACH) {
            const pull = (1 - distance / MOUSE_REACH) * gust;
            const cap = (v: number) => Math.max(-MAX_PUSH, Math.min(MAX_PUSH, v));
            // Mostly along with the mouse, with a little curl so flakes swirl around it.
            const curl = 0.35 * Math.sign(mouse.vx * dy - mouse.vy * dx);
            f.pushX += (cap((mouse.vx + mouse.vy * curl) * MOUSE_PULL) - f.pushX) * pull;
            f.pushY += (cap((mouse.vy - mouse.vx * curl) * MOUSE_PULL) - f.pushY) * pull;
          }
        }
        f.pushX *= settle;
        f.pushY *= settle;
        f.x += (breeze + Math.sin(now / 1400 + f.phase) * f.sway + f.pushX) * dt;
        f.y += (f.fall + f.pushY) * dt;

        // Off one edge, back in on the other.
        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        } else if (f.y < -40) f.y = height + 10;
        if (f.x > width + 16) f.x = -16;
        else if (f.x < -16) f.x = width + 16;

        ctx.globalAlpha = f.alpha;
        // The sprite has a soft edge, so draw it a bit larger than the flake.
        const s = f.size * 1.5;
        ctx.drawImage(f.soft ? blurry : crisp, f.x - s / 2, f.y - s / 2, s, s);
      }
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const update = () => {
      stop();
      if (calm.matches || document.hidden) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      resize();
      update();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("visibilitychange", update);
      calm.addEventListener("change", update);
    };
    // Wait for the page to finish loading, so the snow never competes with it.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      stop();
      window.removeEventListener("load", start);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-snow
      className="pointer-events-none fixed inset-0 z-30 h-full w-full motion-reduce:hidden print:hidden"
    />
  );
}

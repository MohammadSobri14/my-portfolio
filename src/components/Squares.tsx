"use client";

import React, { useRef, useEffect } from "react";

type CanvasStrokeStyle = string | CanvasGradient | CanvasPattern;

interface SquaresProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  borderColor?: CanvasStrokeStyle;
  squareSize?: number;
  hoverFillColor?: string;
  hoverBorderColor?: string;
  fadeColor?: string;
}

interface GridOffset {
  x: number;
  y: number;
}

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

function parseColorToRgba(color: string, fallback: RgbaColor): RgbaColor {
  const rgbaMatch = color.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i,
  );
  if (rgbaMatch) {
    return {
      r: Number(rgbaMatch[1]),
      g: Number(rgbaMatch[2]),
      b: Number(rgbaMatch[3]),
      a: rgbaMatch[4] !== undefined ? Number(rgbaMatch[4]) : 1,
    };
  }

  const hex = color.trim().replace(/^#/, "");
  if (hex.length === 3 || hex.length === 6) {
    const full =
      hex.length === 3
        ? hex
            .split("")
            .map((c) => c + c)
            .join("")
        : hex;
    const num = Number.parseInt(full, 16);
    if (!Number.isNaN(num)) {
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255,
        a: 1,
      };
    }
  }

  return fallback;
}

const Squares: React.FC<SquaresProps> = ({
  direction = "diagonal",
  speed = 0.4,
  borderColor = "rgba(148, 163, 184, 0.14)",
  squareSize = 42,
  hoverFillColor = "rgba(6, 182, 212, 0.24)",
  hoverBorderColor = "rgba(34, 211, 238, 0.55)",
  fadeColor = "#0E1117",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const isVisibleRef = useRef(true);
  const gridOffset = useRef<GridOffset>({ x: 0, y: 0 });
  const hoveredSquare = useRef<{ x: number; y: number } | null>(null);
  const pointerTarget = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const pointerSmooth = useRef<{ x: number; y: number; alpha: number }>({
    x: 0,
    y: 0,
    alpha: 0,
  });
  const cellGlows = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const fillRgba = parseColorToRgba(hoverFillColor, {
      r: 6,
      g: 182,
      b: 212,
      a: 0.24,
    });
    const borderRgba = parseColorToRgba(hoverBorderColor, {
      r: 34,
      g: 211,
      b: 238,
      a: 0.55,
    });

    let logicalWidth = 0;
    let logicalHeight = 0;
    let vignetteGradient: CanvasGradient | null = null;
    let lastTime = performance.now();
    let lastDrawTime = 0;

    const resizeCanvas = () => {
      logicalWidth = canvas.offsetWidth;
      logicalHeight = canvas.offsetHeight;
      canvas.width = Math.max(1, logicalWidth);
      canvas.height = Math.max(1, logicalHeight);

      const radius = Math.sqrt(logicalWidth ** 2 + logicalHeight ** 2) / 2;
      const grad = ctx.createRadialGradient(
        logicalWidth / 2,
        logicalHeight / 2,
        radius * 0.25,
        logicalWidth / 2,
        logicalHeight / 2,
        Math.max(radius, 1),
      );
      grad.addColorStop(0, "rgba(0, 0, 0, 0)");
      grad.addColorStop(1, fadeColor);
      vignetteGradient = grad;
    };

    const draw = (dt: number) => {
      if (!logicalWidth || !logicalHeight) return;
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      // Smoothly update cell hover trail intensities
      const activeKey = hoveredSquare.current
        ? `${hoveredSquare.current.x},${hoveredSquare.current.y}`
        : null;

      if (activeKey) {
        const current = cellGlows.current.get(activeKey) ?? 0;
        const next = prefersReduced ? 1 : Math.min(1, current + dt * 9);
        cellGlows.current.set(activeKey, next);
      }

      if (!prefersReduced) {
        for (const [key, intensity] of cellGlows.current.entries()) {
          if (key === activeKey) continue;
          const decayed = intensity - dt * 2.1;
          if (decayed <= 0.01) {
            cellGlows.current.delete(key);
          } else {
            cellGlows.current.set(key, decayed);
          }
        }
      } else {
        for (const key of cellGlows.current.keys()) {
          if (key !== activeKey) cellGlows.current.delete(key);
        }
      }

      // Smoothly interpolate spotlight cursor position & opacity
      const target = pointerTarget.current;
      const smooth = pointerSmooth.current;
      const followLerp = prefersReduced ? 1 : 1 - Math.exp(-dt * 12);
      const alphaLerp = prefersReduced ? 1 : 1 - Math.exp(-dt * 8);
      if (target.active) {
        if (smooth.alpha < 0.02) {
          smooth.x = target.x;
          smooth.y = target.y;
        } else {
          smooth.x += (target.x - smooth.x) * followLerp;
          smooth.y += (target.y - smooth.y) * followLerp;
        }
        smooth.alpha += (1 - smooth.alpha) * alphaLerp;
      } else {
        smooth.alpha += (0 - smooth.alpha) * alphaLerp;
      }

      const offsetX =
        ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
      const offsetY =
        ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

      // 1. Draw all base grid lines in ONE batched path (fast!)
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = borderColor;
      for (let x = -offsetX; x <= logicalWidth; x += squareSize) {
        const px = Math.round(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, logicalHeight);
      }
      for (let y = -offsetY; y <= logicalHeight; y += squareSize) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(logicalWidth, py);
      }
      ctx.stroke();

      // 2. Draw ONLY the glowing hovered cells (typically 1-8 cells)
      for (const [key, glow] of cellGlows.current.entries()) {
        if (glow <= 0.01) continue;
        const commaIdx = key.indexOf(",");
        const col = Number(key.slice(0, commaIdx));
        const row = Number(key.slice(commaIdx + 1));
        const drawX = col * squareSize - gridOffset.current.x;
        const drawY = row * squareSize - gridOffset.current.y;

        if (
          drawX + squareSize < 0 ||
          drawX > logicalWidth ||
          drawY + squareSize < 0 ||
          drawY > logicalHeight
        ) {
          continue;
        }

        const eased = 1 - (1 - glow) * (1 - glow);
        ctx.fillStyle = `rgba(${fillRgba.r}, ${fillRgba.g}, ${fillRgba.b}, ${(fillRgba.a * eased).toFixed(3)})`;
        ctx.fillRect(drawX, drawY, squareSize, squareSize);

        ctx.strokeStyle = `rgba(${borderRgba.r}, ${borderRgba.g}, ${borderRgba.b}, ${(borderRgba.a * eased).toFixed(3)})`;
        ctx.strokeRect(drawX + 0.5, drawY + 0.5, squareSize - 1, squareSize - 1);
      }

      // 3. Soft ambient radial spotlight following the cursor
      if (smooth.alpha > 0.01) {
        const spotRadius = squareSize * 4.2;
        const spotGradient = ctx.createRadialGradient(
          smooth.x,
          smooth.y,
          0,
          smooth.x,
          smooth.y,
          spotRadius,
        );
        spotGradient.addColorStop(
          0,
          `rgba(${fillRgba.r}, ${fillRgba.g}, ${fillRgba.b}, ${(fillRgba.a * 0.65 * smooth.alpha).toFixed(3)})`,
        );
        spotGradient.addColorStop(
          0.55,
          `rgba(${fillRgba.r}, ${fillRgba.g}, ${fillRgba.b}, ${(fillRgba.a * 0.2 * smooth.alpha).toFixed(3)})`,
        );
        spotGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = spotGradient;
        ctx.fillRect(
          smooth.x - spotRadius,
          smooth.y - spotRadius,
          spotRadius * 2,
          spotRadius * 2,
        );
      }

      // 4. Cached edge vignette fade into page background
      if (vignetteGradient) {
        ctx.fillStyle = vignetteGradient;
        ctx.fillRect(0, 0, logicalWidth, logicalHeight);
      }
    };

    const animate = (now: number) => {
      if (!isVisibleRef.current) {
        animationRef.current = null;
        return;
      }

      animationRef.current = requestAnimationFrame(animate);

      // Run 60fps while actively hovering/fading, throttle idle drift to ~30fps
      const interactive =
        pointerTarget.current.active ||
        pointerSmooth.current.alpha > 0.02 ||
        cellGlows.current.size > 0;
      const minInterval = interactive ? 14 : 33;
      if (now - lastDrawTime < minInterval) return;
      lastDrawTime = now;

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.06);
      lastTime = now;

      const step = Math.max(speed, 0.1) * dt * 60;
      switch (direction) {
        case "right":
          gridOffset.current.x -= step;
          break;
        case "left":
          gridOffset.current.x += step;
          break;
        case "up":
          gridOffset.current.y += step;
          break;
        case "down":
          gridOffset.current.y -= step;
          break;
        case "diagonal":
          gridOffset.current.x -= step;
          gridOffset.current.y -= step;
          break;
      }

      draw(dt);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisibleRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        if (hoveredSquare.current !== null || pointerTarget.current.active) {
          hoveredSquare.current = null;
          pointerTarget.current.active = false;
          if (prefersReduced) draw(0.016);
        }
        return;
      }

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      pointerTarget.current = { x: mouseX, y: mouseY, active: true };
      hoveredSquare.current = {
        x: Math.floor((mouseX + gridOffset.current.x) / squareSize),
        y: Math.floor((mouseY + gridOffset.current.y) / squareSize),
      };

      if (prefersReduced) draw(0.016);
    };

    const handlePointerLeave = () => {
      hoveredSquare.current = null;
      pointerTarget.current.active = false;
      if (prefersReduced) draw(0.016);
    };

    resizeCanvas();
    draw(0.016);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisibleRef.current = visible;
        if (visible && !prefersReduced && animationRef.current === null) {
          lastTime = performance.now();
          animationRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    if (!prefersReduced) {
      lastTime = performance.now();
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave,
      );
      window.removeEventListener("blur", handlePointerLeave);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [
    direction,
    speed,
    borderColor,
    hoverFillColor,
    hoverBorderColor,
    squareSize,
    fadeColor,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none block h-full w-full"
    />
  );
};

export default Squares;

"use client";

import React, { useRef, useEffect } from "react";

type CanvasStrokeStyle = string | CanvasGradient | CanvasPattern;

interface SquaresProps {
  direction?: "diagonal" | "up" | "right" | "down" | "left";
  speed?: number;
  borderColor?: CanvasStrokeStyle;
  squareSize?: number;
  hoverFillColor?: CanvasStrokeStyle;
  fadeColor?: string;
}

interface GridOffset {
  x: number;
  y: number;
}

const Squares: React.FC<SquaresProps> = ({
  direction = "diagonal",
  speed = 0.4,
  borderColor = "rgba(148, 163, 184, 0.14)",
  squareSize = 42,
  hoverFillColor = "rgba(6, 182, 212, 0.12)",
  fadeColor = "#0E1117",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const isVisibleRef = useRef(true);
  const gridOffset = useRef<GridOffset>({ x: 0, y: 0 });
  const hoveredSquare = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const draw = () => {
      if (!canvas.width || !canvas.height) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const offsetX = gridOffset.current.x % squareSize;
      const offsetY = gridOffset.current.y % squareSize;

      for (let x = -squareSize; x < canvas.width + squareSize; x += squareSize) {
        for (
          let y = -squareSize;
          y < canvas.height + squareSize;
          y += squareSize
        ) {
          const drawX = x - offsetX;
          const drawY = y - offsetY;

          const currentX = Math.floor((x + gridOffset.current.x) / squareSize);
          const currentY = Math.floor((y + gridOffset.current.y) / squareSize);

          if (
            hoveredSquare.current &&
            currentX === hoveredSquare.current.x &&
            currentY === hoveredSquare.current.y
          ) {
            ctx.fillStyle = hoverFillColor;
            ctx.fillRect(drawX, drawY, squareSize, squareSize);
          }

          ctx.strokeStyle = borderColor;
          ctx.strokeRect(drawX, drawY, squareSize, squareSize);
        }
      }

      const radius = Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2;
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(radius, 1),
      );
      gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
      gradient.addColorStop(1, fadeColor);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const animate = () => {
      if (!isVisibleRef.current) {
        animationRef.current = null;
        return;
      }

      const effectiveSpeed = Math.max(speed, 0.1);
      switch (direction) {
        case "right":
          gridOffset.current.x -= effectiveSpeed;
          break;
        case "left":
          gridOffset.current.x += effectiveSpeed;
          break;
        case "up":
          gridOffset.current.y += effectiveSpeed;
          break;
        case "down":
          gridOffset.current.y -= effectiveSpeed;
          break;
        case "diagonal":
          gridOffset.current.x -= effectiveSpeed;
          gridOffset.current.y -= effectiveSpeed;
          break;
      }

      draw();
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      hoveredSquare.current = {
        x: Math.floor((mouseX + gridOffset.current.x) / squareSize),
        y: Math.floor((mouseY + gridOffset.current.y) / squareSize),
      };
      if (prefersReduced) draw();
    };

    const handleMouseLeave = () => {
      hoveredSquare.current = null;
      if (prefersReduced) draw();
    };

    resizeCanvas();
    draw();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisibleRef.current = visible;
        if (visible && !prefersReduced && animationRef.current === null) {
          animationRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    window.addEventListener("resize", resizeCanvas);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    if (!prefersReduced) {
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [direction, speed, borderColor, hoverFillColor, squareSize, fadeColor]);

  return <canvas ref={canvasRef} className="block h-full w-full" />;
};

export default Squares;

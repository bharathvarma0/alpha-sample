"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface MorphingPatternBackgroundProps {
  className?: string;
  color?: string;
  speed?: number;
  patternType?: "grid" | "dots" | "waves" | "hexagons";
  interactive?: boolean;
}

export function MorphingPatternBackground({
  className,
  color = "rgba(59, 130, 246, 0.1)",
  speed = 1,
  patternType = "grid",
  interactive = true,
}: MorphingPatternBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scrollValue = useMotionValue(0);

  useEffect(() => {
    scrollYProgress.on("change", (latest) => {
      scrollValue.set(latest);
    });
  }, [scrollYProgress, scrollValue]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    if (interactive) {
      container.addEventListener("mousemove", handleMouseMove);
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        requestAnimationFrame(resizeCanvas);
        return;
      }
      width = rect.width;
      height = rect.height;
      canvas.width = width;
      canvas.height = height;
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    const drawPattern = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01 * speed;

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.1;
      mouseY += (targetMouseY - mouseY) * 0.1;

      // Get scroll progress
      const scrollProgress = scrollValue.get();

      if (patternType === "grid") {
        drawMorphingGrid(ctx, width, height, time, color, mouseX, mouseY, scrollProgress);
      } else if (patternType === "dots") {
        drawMorphingDots(ctx, width, height, time, color, mouseX, mouseY, scrollProgress);
      } else if (patternType === "waves") {
        drawMorphingWaves(ctx, width, height, time, color, mouseX, mouseY, scrollProgress);
      } else if (patternType === "hexagons") {
        drawMorphingHexagons(ctx, width, height, time, color, mouseX, mouseY, scrollProgress);
      }

      animationFrameRef.current = requestAnimationFrame(drawPattern);
    };

    drawPattern();

    return () => {
      resizeObserver.disconnect();
      if (interactive) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [color, speed, patternType, interactive, scrollValue]);

  return (
    <div ref={containerRef} className={cn("absolute inset-0 w-full h-full", className)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}

function drawMorphingGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  color: string,
  mouseX: number,
  mouseY: number,
  scrollProgress: number
) {
  const gridSize = 50;
  const offsetX = (Math.sin(time) * 20) % gridSize;
  const offsetY = (Math.cos(time * 0.7) * 20) % gridSize;
  
  // Mouse influence
  const mouseInfluenceX = mouseX * 30;
  const mouseInfluenceY = mouseY * 30;
  const scrollInfluence = scrollProgress * 20;

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  // Vertical lines with morphing and interaction
  for (let x = -gridSize + (offsetX % gridSize); x < width + gridSize; x += gridSize) {
    const distanceFromMouse = Math.abs(x - (width / 2 + mouseInfluenceX));
    const mouseEffect = Math.max(0, 1 - distanceFromMouse / 300) * 20;
    
    const wave = 
      Math.sin((x / width) * Math.PI * 4 + time) * 10 +
      Math.sin((x / width) * Math.PI * 8 + time * 2) * 5 +
      mouseEffect * mouseX +
      scrollInfluence * Math.sin(time + x * 0.01);
    
    ctx.beginPath();
    ctx.moveTo(x + wave, 0);
    ctx.lineTo(x + wave + Math.sin(time * 2) * 5, height);
    ctx.stroke();
  }

  // Horizontal lines with morphing and interaction
  for (let y = -gridSize + (offsetY % gridSize); y < height + gridSize; y += gridSize) {
    const distanceFromMouse = Math.abs(y - (height / 2 + mouseInfluenceY));
    const mouseEffect = Math.max(0, 1 - distanceFromMouse / 300) * 20;
    
    const wave = 
      Math.cos((y / height) * Math.PI * 4 + time) * 10 +
      Math.cos((y / height) * Math.PI * 8 + time * 2) * 5 +
      mouseEffect * mouseY +
      scrollInfluence * Math.cos(time + y * 0.01);
    
    ctx.beginPath();
    ctx.moveTo(0, y + wave);
    ctx.lineTo(width, y + wave + Math.cos(time * 2) * 5);
    ctx.stroke();
  }
}

function drawMorphingDots(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  color: string,
  mouseX: number,
  mouseY: number,
  scrollProgress: number
) {
  const spacing = 40;
  const radius = 2;
  const mouseXPos = (mouseX + 1) * width / 2;
  const mouseYPos = (mouseY + 1) * height / 2;

  for (let x = 0; x < width; x += spacing) {
    for (let y = 0; y < height; y += spacing) {
      const distance = Math.sqrt(
        Math.pow(x - width / 2, 2) + Math.pow(y - height / 2, 2)
      );
      const maxDistance = Math.sqrt(Math.pow(width / 2, 2) + Math.pow(height / 2, 2));
      const normalizedDistance = distance / maxDistance;

      // Mouse interaction
      const mouseDistance = Math.sqrt(
        Math.pow(x - mouseXPos, 2) + Math.pow(y - mouseYPos, 2)
      );
      const mouseInfluence = Math.max(0, 1 - mouseDistance / 200);
      const mousePushX = (x - mouseXPos) / mouseDistance * mouseInfluence * 30;
      const mousePushY = (y - mouseYPos) / mouseDistance * mouseInfluence * 30;

      const waveX = 
        Math.sin(time + normalizedDistance * Math.PI * 2) * 10 +
        mousePushX +
        scrollProgress * Math.sin(time + x * 0.05) * 5;
      const waveY = 
        Math.cos(time + normalizedDistance * Math.PI * 2) * 10 +
        mousePushY +
        scrollProgress * Math.cos(time + y * 0.05) * 5;
      
      const size = 
        radius + 
        Math.sin(time * 2 + normalizedDistance * Math.PI * 4) * 1.5 +
        mouseInfluence * 2 +
        scrollProgress * 1;

      const alpha = 
        0.3 + 
        Math.sin(time + normalizedDistance * Math.PI) * 0.2 +
        mouseInfluence * 0.3;
      ctx.fillStyle = color.replace("0.1", alpha.toString());
      ctx.beginPath();
      ctx.arc(x + waveX, y + waveY, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawMorphingWaves(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  color: string,
  mouseX: number,
  mouseY: number,
  scrollProgress: number
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;

  const waveCount = 5;
  const mouseXPos = (mouseX + 1) * width;
  const mouseYPos = (mouseY + 1) * height;

  for (let i = 0; i < waveCount; i++) {
    const baseY = (height / (waveCount + 1)) * (i + 1);
    const frequency = 0.02 + i * 0.01;
    const amplitude = 30 + Math.sin(time + i) * 10 + scrollProgress * 15;

    // Mouse influence on wave position
    const mouseInfluence = Math.max(0, 1 - Math.abs(baseY - mouseYPos) / 200) * 20;

    ctx.beginPath();
    for (let x = 0; x < width; x += 2) {
      const distanceFromMouse = Math.abs(x - mouseXPos);
      const mouseEffect = Math.max(0, 1 - distanceFromMouse / 300) * mouseInfluence;
      
      const waveY =
        baseY +
        Math.sin(x * frequency + time * (1 + i * 0.2)) * amplitude +
        Math.cos(x * frequency * 0.5 + time * 0.5) * (amplitude * 0.3) +
        mouseEffect * mouseY +
        scrollProgress * Math.sin(time * 0.5 + i) * 10;
      
      if (x === 0) {
        ctx.moveTo(x, waveY);
      } else {
        ctx.lineTo(x, waveY);
      }
    }
    ctx.stroke();
  }
}

function drawMorphingHexagons(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  color: string,
  mouseX: number,
  mouseY: number,
  scrollProgress: number
) {
  const size = 30;
  const spacing = size * 1.5;
  const mouseXPos = (mouseX + 1) * width / 2;
  const mouseYPos = (mouseY + 1) * height / 2;

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  for (let y = -spacing; y < height + spacing; y += spacing * 0.75) {
    const offsetX = (y % (spacing * 1.5) === 0 ? 0 : spacing * 0.75);
    for (let x = -spacing + offsetX; x < width + spacing; x += spacing * 1.5) {
      const distance = Math.sqrt(
        Math.pow(x - width / 2, 2) + Math.pow(y - height / 2, 2)
      );
      
      // Mouse interaction
      const mouseDistance = Math.sqrt(
        Math.pow(x - mouseXPos, 2) + Math.pow(y - mouseYPos, 2)
      );
      const mouseInfluence = Math.max(0, 1 - mouseDistance / 250);
      
      const scale = 
        1 + 
        Math.sin(time + distance * 0.01) * 0.2 +
        mouseInfluence * 0.3 +
        scrollProgress * 0.2;
      
      const rotation = 
        (time * 0.5 + distance * 0.01) % (Math.PI * 2) +
        mouseInfluence * mouseX * 0.5 +
        scrollProgress * Math.PI * 0.5;

      // Mouse push effect
      const pushX = (x - mouseXPos) / mouseDistance * mouseInfluence * 20;
      const pushY = (y - mouseYPos) / mouseDistance * mouseInfluence * 20;

      drawHexagon(ctx, x + pushX, y + pushY, size * scale, rotation, color, mouseInfluence);
    }
  }
}

function drawHexagon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  mouseInfluence: number = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // Adjust opacity based on mouse influence
  const alpha = 0.3 + mouseInfluence * 0.4;
  const adjustedColor = color.replace(/[\d.]+\)$/, `${alpha})`);

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const px = Math.cos(angle) * size;
    const py = Math.sin(angle) * size;
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.strokeStyle = adjustedColor;
  ctx.stroke();

  ctx.restore();
}


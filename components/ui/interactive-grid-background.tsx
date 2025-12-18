"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface InteractiveGridBackgroundProps {
  className?: string;
  gridColor?: string;
  lineColor?: string;
  flowColor?: string;
}

export function InteractiveGridBackground({
  className,
  gridColor = "rgba(59, 130, 246, 0.15)",
  lineColor = "rgba(59, 130, 246, 0.4)",
  flowColor = "rgba(59, 130, 246, 0.6)",
}: InteractiveGridBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        requestAnimationFrame(resizeCanvas);
        return;
      }
      dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    // Grid configuration
    const gridSize = 80;
    let time = 0;

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    // Scroll progress tracking
    const handleScroll = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementTop = rect.top;
      const elementHeight = rect.height;

      let progress = 0;
      if (elementTop < windowHeight && elementTop + elementHeight > 0) {
        const scrolledPast = windowHeight - elementTop;
        const totalScrollDistance = windowHeight + elementHeight;
        progress = Math.max(0, Math.min(1, scrolledPast / totalScrollDistance));
      } else if (elementTop + elementHeight <= 0) {
        progress = 1;
      }

      setScrollProgress(progress);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const animate = () => {
      if (width === 0 || height === 0) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      time += 0.008;

      // Morph factor: 0 = straight grid, 1 = flowing waves
      const morphFactor = Math.min(1, scrollProgress * 1.5);

      const cols = Math.ceil(width / gridSize) + 2;
      const rows = Math.ceil(height / gridSize) + 2;

      // Calculate mouse influence
      const mouseInfluenceRadius = 200;
      const mouseInfluenceStrength = 30;

      // Draw vertical flowing lines
      for (let col = 0; col < cols; col++) {
        const baseX = col * gridSize;
        ctx.beginPath();
        ctx.moveTo(baseX, 0);

        for (let y = 0; y <= height; y += 2) {
          let x = baseX;

          // Wave distortion based on scroll
          if (morphFactor > 0.1) {
            const waveStrength = (morphFactor - 0.1) * 1.11;
            const wave1 = Math.sin((y * 0.02) + (time * 2) + (baseX * 0.01)) * waveStrength * 25;
            const wave2 = Math.cos((y * 0.015) + (time * 1.5) + (baseX * 0.008)) * waveStrength * 15;
            x += wave1 + wave2;
          }

          // Mouse interaction - ripple effect
          const dx = mousePos.x - x;
          const dy = mousePos.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouseInfluenceRadius) {
            const influence = (1 - distance / mouseInfluenceRadius) * mouseInfluenceStrength;
            const angle = Math.atan2(dy, dx);
            x += Math.cos(angle + Math.PI / 2) * influence * (1 - distance / mouseInfluenceRadius);
          }

          ctx.lineTo(x, y);
        }

        const opacity = morphFactor < 0.5 
          ? 0.4 * (1 - morphFactor * 2) 
          : 0.3 * morphFactor;
        
        ctx.strokeStyle = morphFactor < 0.5 ? lineColor : flowColor;
        ctx.lineWidth = morphFactor < 0.5 ? 0.5 : 1;
        ctx.globalAlpha = opacity;
        ctx.stroke();
      }

      // Draw horizontal flowing lines
      for (let row = 0; row < rows; row++) {
        const baseY = row * gridSize;
        ctx.beginPath();
        ctx.moveTo(0, baseY);

        for (let x = 0; x <= width; x += 2) {
          let y = baseY;

          // Wave distortion based on scroll
          if (morphFactor > 0.1) {
            const waveStrength = (morphFactor - 0.1) * 1.11;
            const wave1 = Math.sin((x * 0.02) + (time * 2) + (baseY * 0.01)) * waveStrength * 25;
            const wave2 = Math.cos((x * 0.015) + (time * 1.5) + (baseY * 0.008)) * waveStrength * 15;
            y += wave1 + wave2;
          }

          // Mouse interaction - ripple effect
          const dx = mousePos.x - x;
          const dy = mousePos.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouseInfluenceRadius) {
            const influence = (1 - distance / mouseInfluenceRadius) * mouseInfluenceStrength;
            const angle = Math.atan2(dy, dx);
            y += Math.sin(angle + Math.PI / 2) * influence * (1 - distance / mouseInfluenceRadius);
          }

          ctx.lineTo(x, y);
        }

        const opacity = morphFactor < 0.5 
          ? 0.4 * (1 - morphFactor * 2) 
          : 0.3 * morphFactor;
        
        ctx.strokeStyle = morphFactor < 0.5 ? lineColor : flowColor;
        ctx.lineWidth = morphFactor < 0.5 ? 0.5 : 1;
        ctx.globalAlpha = opacity;
        ctx.stroke();
      }

      // Draw flowing mesh connections when morphed
      if (morphFactor > 0.4) {
        const meshDensity = Math.floor(morphFactor * 8);
        const meshSize = gridSize / (meshDensity + 1);

        for (let i = 0; i < cols * meshDensity; i++) {
          for (let j = 0; j < rows * meshDensity; j++) {
            const x1 = (i * meshSize) % width;
            const y1 = (j * meshSize) % height;
            
            // Add wave distortion
            const waveX = Math.sin((x1 * 0.01) + (y1 * 0.01) + time) * morphFactor * 20;
            const waveY = Math.cos((x1 * 0.01) + (y1 * 0.01) + time) * morphFactor * 20;
            
            const px = x1 + waveX;
            const py = y1 + waveY;

            // Connect to nearby points
            const neighbors = [
              { x: px + meshSize, y: py },
              { x: px, y: py + meshSize },
            ];

            neighbors.forEach((neighbor) => {
              if (neighbor.x < width && neighbor.y < height) {
                const dist = Math.sqrt(
                  Math.pow(neighbor.x - px, 2) + Math.pow(neighbor.y - py, 2)
                );
                
                if (dist < meshSize * 1.5) {
                  ctx.beginPath();
                  ctx.moveTo(px, py);
                  
                  // Curved connection
                  const midX = (px + neighbor.x) / 2;
                  const midY = (py + neighbor.y) / 2;
                  const curveX = midX + Math.sin(time + px * 0.01) * morphFactor * 10;
                  const curveY = midY + Math.cos(time + py * 0.01) * morphFactor * 10;
                  
                  ctx.quadraticCurveTo(curveX, curveY, neighbor.x, neighbor.y);
                  
                  ctx.strokeStyle = flowColor;
                  ctx.lineWidth = 0.5;
                  ctx.globalAlpha = 0.2 * morphFactor;
                  ctx.stroke();
                }
              }
            });
          }
        }
      }

      ctx.globalAlpha = 1;
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gridColor, lineColor, flowColor, scrollProgress, mousePos]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 w-full h-full overflow-hidden", className)}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}

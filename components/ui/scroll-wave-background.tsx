"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollWaveBackgroundProps {
  className?: string;
  waveColor?: string;
  waveCount?: number;
  speed?: number;
  amplitude?: number;
}

export function ScrollWaveBackground({
  className,
  waveColor = "rgba(59, 130, 246, 0.3)",
  waveCount = 3,
  speed = 1,
  amplitude = 50,
}: ScrollWaveBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const waveOffset = useTransform(scrollYProgress, [0, 1], [0, 1000 * speed]);

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        {Array.from({ length: waveCount }).map((_, index) => {
          const waveSpeed = (index + 1) * 0.3;
          const waveAmplitude = amplitude * (1 - index * 0.2);
          const opacity = 0.3 - index * 0.1;
          const xTransform = useTransform(
            scrollYProgress,
            [0, 1],
            [0, 200 * speed * waveSpeed]
          );

          return (
            <motion.path
              key={index}
              d={`M 0,400 Q 300,${400 - waveAmplitude} 600,400 T 1200,400 L 1200,800 L 0,800 Z`}
              fill={waveColor}
              opacity={opacity}
              style={{
                x: xTransform,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}

interface ScrollMorphingBlobProps {
  className?: string;
  color?: string;
  blobCount?: number;
  speed?: number;
}

export function ScrollMorphingBlob({
  className,
  color = "rgba(59, 130, 246, 0.2)",
  blobCount = 3,
  speed = 1,
}: ScrollMorphingBlobProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {Array.from({ length: blobCount }).map((_, index) => {
        const size = 300 + index * 100;
        const x = 20 + index * 30;
        const y = 20 + index * 25;

        const scale = useTransform(
          scrollYProgress,
          [0, 0.5, 1],
          [1, 1.2 + index * 0.1, 1]
        );
        const rotate = useTransform(
          scrollYProgress,
          [0, 1],
          [0, 360 * speed * (index % 2 === 0 ? 1 : -1)]
        );
        const xPos = useTransform(
          scrollYProgress,
          [0, 1],
          [x, x + Math.sin(index) * 50]
        );
        const yPos = useTransform(
          scrollYProgress,
          [0, 1],
          [y, y + Math.cos(index) * 50]
        );

        return (
          <motion.div
            key={index}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
              background: color,
              filter: "blur(60px)",
              scale,
              rotate,
              x: xPos,
              y: yPos,
            }}
          />
        );
      })}
    </div>
  );
}


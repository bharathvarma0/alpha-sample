"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollGradientShiftProps {
  className?: string;
  colors?: string[];
  direction?: "horizontal" | "vertical" | "radial";
  speed?: number;
}

export function ScrollGradientShift({
  className,
  colors = [
    "rgba(59, 130, 246, 0.1)",
    "rgba(139, 92, 246, 0.1)",
    "rgba(236, 72, 153, 0.1)",
    "rgba(59, 130, 246, 0.1)",
  ],
  direction = "radial",
  speed = 1,
}: ScrollGradientShiftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const gradientPosition = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100 * speed]
  );

  const getGradient = (position: number) => {
    const index = Math.floor((position / 100) % colors.length);
    const nextIndex = (index + 1) % colors.length;
    const progress = (position / 100) % 1;

    if (direction === "radial") {
      return `radial-gradient(circle at 50% ${position}%, ${colors[index]} 0%, ${colors[nextIndex]} 50%, transparent 100%)`;
    } else if (direction === "horizontal") {
      return `linear-gradient(to right, ${colors[index]} 0%, ${colors[nextIndex]} 100%)`;
    } else {
      return `linear-gradient(to bottom, ${colors[index]} 0%, ${colors[nextIndex]} 100%)`;
    }
  };

  const background = useTransform(scrollYProgress, (progress) =>
    getGradient(progress * 100 * speed)
  );

  return (
    <motion.div
      ref={ref}
      className={cn("absolute inset-0 pointer-events-none", className)}
      style={{
        background,
      }}
    />
  );
}

interface ScrollGradientTextProps {
  children: React.ReactNode;
  className?: string;
  gradientColors?: string[];
  speed?: number;
}

export function ScrollGradientText({
  children,
  className,
  gradientColors = [
    "rgb(59, 130, 246)",
    "rgb(139, 92, 246)",
    "rgb(236, 72, 153)",
    "rgb(59, 130, 246)",
  ],
  speed = 1,
}: ScrollGradientTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const gradientPosition = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100 * speed]
  );

  const background = useTransform(scrollYProgress, (progress) => {
    const position = progress * 100 * speed;
    const index = Math.floor((position / 100) % gradientColors.length);
    const nextIndex = (index + 1) % gradientColors.length;
    return `linear-gradient(90deg, ${gradientColors[index]}, ${gradientColors[nextIndex]})`;
  });

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{
        background,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {children}
    </motion.div>
  );
}


"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollFadeRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  distance?: number;
}

export function ScrollFadeReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 50,
}: ScrollFadeRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { y: 0, x: distance },
    right: { y: 0, x: -distance },
  };

  const initial = directionMap[direction];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...initial }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...initial }
      }
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollFadeRevealContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function ScrollFadeRevealContainer({
  children,
  className,
  stagger = 0.1,
}: ScrollFadeRevealContainerProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {React.Children.map(children, (child, index) => (
        <ScrollFadeReveal key={index} delay={index * stagger}>
          {child}
        </ScrollFadeReveal>
      ))}
    </div>
  );
}


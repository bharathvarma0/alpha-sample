"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollScaleTransformProps {
  children: React.ReactNode;
  className?: string;
  scaleFrom?: number;
  scaleTo?: number;
  rotateFrom?: number;
  rotateTo?: number;
  opacityFrom?: number;
  opacityTo?: number;
  threshold?: number;
}

export function ScrollScaleTransform({
  children,
  className,
  scaleFrom = 0.8,
  scaleTo = 1,
  rotateFrom = 0,
  rotateTo = 0,
  opacityFrom = 0.3,
  opacityTo = 1,
  threshold = 0.5,
}: ScrollScaleTransformProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, threshold, 1], [scaleFrom, scaleTo, scaleTo]);
  const rotate = useTransform(scrollYProgress, [0, threshold, 1], [rotateFrom, rotateTo, rotateTo]);
  const opacity = useTransform(scrollYProgress, [0, threshold, 1], [opacityFrom, opacityTo, opacityTo]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        rotate,
        opacity,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxScaleProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ScrollParallaxScale({
  children,
  className,
  speed = 0.5,
}: ScrollParallaxScaleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1 - speed * 0.3, 1 + speed * 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        y,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}


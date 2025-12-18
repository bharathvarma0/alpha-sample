"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollBlurRevealProps {
  children: React.ReactNode;
  className?: string;
  blurFrom?: number;
  blurTo?: number;
  threshold?: number;
}

export function ScrollBlurReveal({
  children,
  className,
  blurFrom = 20,
  blurTo = 0,
  threshold = 0.5,
}: ScrollBlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const blur = useTransform(
    scrollYProgress,
    [0, threshold, 1],
    [blurFrom, blurTo, blurTo]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, threshold, 1],
    [0.3, 1, 1]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        filter: `blur(${blur}px)`,
        opacity,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollBlurInViewProps {
  children: React.ReactNode;
  className?: string;
  blurAmount?: number;
  delay?: number;
}

export function ScrollBlurInView({
  children,
  className,
  blurAmount = 20,
  delay = 0,
}: ScrollBlurInViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ filter: `blur(${blurAmount}px)`, opacity: 0 }}
      animate={
        isInView
          ? { filter: "blur(0px)", opacity: 1 }
          : { filter: `blur(${blurAmount}px)`, opacity: 0 }
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}


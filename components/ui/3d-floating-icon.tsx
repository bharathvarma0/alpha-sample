"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FloatingIcon3DProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  initialY?: number;
}

export function FloatingIcon3D({
  children,
  className = "",
  speed = 1,
  initialY = 0,
}: FloatingIcon3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [initialY, initialY - 100 * speed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360 * speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate, scale }}
      className={className}
      whileHover={{ scale: 1.2, rotate: [0, -10, 10, -10, 0] }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}


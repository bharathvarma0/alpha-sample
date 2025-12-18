"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceCard3DProps {
  title: string;
  description: string;
  features?: string[];
  icon?: React.ReactNode;
  gradient?: string;
  className?: string;
  delay?: number;
}

export function ServiceCard3D({
  title,
  description,
  features = [],
  icon,
  gradient = "from-blue-500/20 to-purple-500/20",
  className,
  delay = 0,
}: ServiceCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, {
    stiffness: 500,
    damping: 100,
  });
  const mouseYSpring = useSpring(y, {
    stiffness: 500,
    damping: 100,
  });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["17.5deg", "-17.5deg"]
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-17.5deg", "17.5deg"]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className={cn("relative w-full", className)}
    >
      <motion.div
        style={{
          transform: "translateZ(75px)",
          transformStyle: "preserve-3d",
        }}
        className="relative h-full"
      >
        <div className="relative group cursor-pointer">
          <motion.div
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.3 }}
            className={cn(
              "relative h-full p-8 rounded-2xl border border-white/10 bg-gradient-to-br",
              gradient,
              "backdrop-blur-sm shadow-2xl overflow-hidden"
            )}
          >
            {/* Animated background gradient */}
            <motion.div
              animate={{
                background: isHovered
                  ? "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3), transparent 70%)"
                  : "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1), transparent 70%)",
              }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 pointer-events-none"
            />

            {/* Glow effect */}
            <motion.div
              animate={{
                opacity: isHovered ? 0.6 : 0.3,
                scale: isHovered ? 1.2 : 1,
              }}
              transition={{ duration: 0.3 }}
              className={cn(
                "absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 -z-10"
              )}
            />

            {/* Content */}
            <div className="relative z-10">
              {icon && (
                <motion.div
                  animate={{
                    rotate: isHovered ? [0, 10, -10, 0] : 0,
                    scale: isHovered ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 text-4xl"
                >
                  {icon}
                </motion.div>
              )}

              <motion.h3
                style={{ transform: "translateZ(50px)" }}
                className="text-2xl font-bold text-white mb-4 font-playfair"
              >
                {title}
              </motion.h3>

              <motion.p
                style={{ transform: "translateZ(25px)" }}
                className="text-neutral-300 mb-6 leading-relaxed font-poppins"
              >
                {description}
              </motion.p>

              {features.length > 0 && (
                <motion.ul
                  style={{ transform: "translateZ(10px)" }}
                  className="space-y-2"
                >
                  {features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: delay + index * 0.1 }}
                      className="flex items-center text-sm text-neutral-400 font-poppins"
                    >
                      <motion.span
                        animate={{
                          scale: isHovered ? [1, 1.2, 1] : 1,
                        }}
                        transition={{ delay: index * 0.1 }}
                        className="mr-2 text-green-400"
                      >
                        ✔
                      </motion.span>
                      {feature}
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </div>

            {/* Shine effect */}
            <motion.div
              animate={{
                x: isHovered ? ["-100%", "200%"] : "-100%",
              }}
              transition={{
                duration: 1.5,
                repeat: isHovered ? Infinity : 0,
                repeatDelay: 0.5,
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}


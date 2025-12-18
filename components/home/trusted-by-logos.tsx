"use client";

import React from "react";
import { AnimatedTooltip } from "../ui/animated-tooltip";
import { ScrollFadeReveal } from "../ui/scroll-fade-reveal";
import { ScrollScaleTransform } from "../ui/scroll-scale-transform";

const techLogos = [
  {
    id: 1,
    name: "AWS",
    designation: "Cloud Infrastructure",
    content: (
      <svg viewBox="0 0 256 154" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M238.715 77.008c-1.05-6.3-5.25-11.55-11.55-14.7-3.15-1.575-6.825-2.1-10.5-2.1-1.575 0-3.15.525-4.725.525-2.625-7.35-8.925-13.125-17.325-15.225-3.15-.525-6.3-.525-9.45 0-6.825 1.575-12.6 5.775-16.8 11.55-1.575-1.05-3.675-1.575-5.775-1.575-3.15 0-6.3 1.05-8.925 3.15-2.625 2.1-4.2 5.25-4.725 8.925-7.875-2.1-16.275-1.575-23.625 1.575-7.35 3.15-13.125 8.925-16.8 16.275-1.05-1.05-2.625-1.575-4.2-1.575-3.15 0-6.3 1.575-8.4 4.2-2.1 2.625-3.15 6.3-2.625 9.975-8.4-1.05-17.325.525-24.675 4.725-7.35 4.2-12.6 10.5-15.225 18.375-1.575 4.725-1.575 9.975 0 14.7 1.05 6.3 5.25 11.55 11.55 14.7 3.15 1.575 6.825 2.1 10.5 2.1 1.575 0 3.15-.525 4.725-.525 2.625 7.35 8.925 13.125 17.325 15.225 3.15.525 6.3.525 9.45 0 6.825-1.575 12.6-5.775 16.8-11.55 1.575 1.05 3.675 1.575 5.775 1.575 3.15 0 6.3-1.05 8.925-3.15 2.625-2.1 4.2-5.25 4.725-8.925 7.875 2.1 16.275 1.575 23.625-1.575 7.35-3.15 13.125-8.925 16.8-16.275 1.05 1.05 2.625 1.575 4.2 1.575 3.15 0 6.3-1.575 8.4-4.2 2.1-2.625 3.15-6.3 2.625-9.975 8.4 1.05 17.325-.525 24.675-4.725 7.35-4.2 12.6-10.5 15.225-18.375 1.575-4.725 1.575-9.975 0-14.7z"/>
      </svg>
    ),
  },
  {
    id: 2,
    name: "React",
    designation: "Frontend Framework",
    content: (
      <svg viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle cx="128" cy="128" r="20" fill="currentColor" />
        <ellipse cx="128" cy="128" rx="100" ry="20" fill="none" stroke="currentColor" strokeWidth="6" />
        <ellipse cx="128" cy="128" rx="100" ry="20" fill="none" stroke="currentColor" strokeWidth="6" transform="rotate(60 128 128)" />
        <ellipse cx="128" cy="128" rx="100" ry="20" fill="none" stroke="currentColor" strokeWidth="6" transform="rotate(-60 128 128)" />
      </svg>
    ),
  },
  {
    id: 3,
    name: "Node.js",
    designation: "Backend Runtime",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M128 20c-59.5 0-108 48.5-108 108s48.5 108 108 108 108-48.5 108-108S187.5 20 128 20zm0 196c-48.5 0-88-39.5-88-88s39.5-88 88-88 88 39.5 88 88-39.5 88-88 88z"/>
        <path d="M128 60c-37.5 0-68 30.5-68 68s30.5 68 68 68 68-30.5 68-68-30.5-68-68-68zm0 116c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48z"/>
      </svg>
    ),
  },
  {
    id: 4,
    name: "Flutter",
    designation: "Mobile Framework",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M128 20L40 108l88 88 88-88L128 20zm0 176L88 156l40-40 40 40-40 40z"/>
        <path d="M128 60L80 108l48 48 48-48-48-48zm0 88l-24 24 24 24 24-24-24-24z"/>
      </svg>
    ),
  },
  {
    id: 5,
    name: "TypeScript",
    designation: "Programming Language",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="20" y="20" width="216" height="216" rx="8" fill="currentColor" />
        <path d="M128 60v40h40v20h-40v76h-20V60h20zm80 0v20h-20v96h-20V80h-20V60h60z" fill="#000"/>
      </svg>
    ),
  },
  {
    id: 6,
    name: "Python",
    designation: "Programming Language",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle cx="100" cy="100" r="30" fill="currentColor" />
        <circle cx="156" cy="156" r="30" fill="currentColor" />
        <path d="M100 130c0 20 15 35 28 35s28-15 28-35" stroke="currentColor" strokeWidth="8" fill="none" />
        <path d="M156 126c0-20-15-35-28-35s-28 15-28 35" stroke="currentColor" strokeWidth="8" fill="none" />
      </svg>
    ),
  },
  {
    id: 7,
    name: "Docker",
    designation: "Container Platform",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M128 20c-59.5 0-108 48.5-108 108s48.5 108 108 108 108-48.5 108-108S187.5 20 128 20zm0 196c-48.5 0-88-39.5-88-88S79.5 40 128 40s88 39.5 88 88-39.5 88-88 88z"/>
        <rect x="80" y="100" width="20" height="20" fill="currentColor" />
        <rect x="110" y="100" width="20" height="20" fill="currentColor" />
        <rect x="80" y="136" width="20" height="20" fill="currentColor" />
        <rect x="110" y="136" width="20" height="20" fill="currentColor" />
        <rect x="156" y="100" width="20" height="20" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 8,
    name: "MongoDB",
    designation: "Database",
    content: (
      <svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M128 20c-59.5 0-108 48.5-108 108s48.5 108 108 108 108-48.5 108-108S187.5 20 128 20zm0 196c-48.5 0-88-39.5-88-88S79.5 40 128 40s88 39.5 88 88-39.5 88-88 88z"/>
        <path d="M128 60L80 108l48 48 48-48-48-48zm0 88l-24 24 24 24 24-24-24-24z"/>
      </svg>
    ),
  },
];

export function TrustedByLogos() {
  return (
    <section className="py-16 bg-black border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <ScrollFadeReveal direction="down" delay={0.1}>
          <p className="text-sm text-neutral-400 text-center mb-8 uppercase tracking-wider">
            Trusted by leading companies
          </p>
        </ScrollFadeReveal>
        <ScrollScaleTransform scaleFrom={0.8} scaleTo={1} threshold={0.5}>
          <div className="flex flex-row items-center justify-center mb-10 w-full flex-wrap gap-6 md:gap-8 lg:gap-12">
            <AnimatedTooltip items={techLogos} />
          </div>
        </ScrollScaleTransform>
        <ScrollFadeReveal direction="up" delay={0.2}>
          <p className="text-xs text-neutral-500 text-center mt-8">
            Built with modern technologies
          </p>
        </ScrollFadeReveal>
      </div>
    </section>
  );
}


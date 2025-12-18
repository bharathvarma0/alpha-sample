"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxFeatureProps {
  imageUrl: string;
  children: React.ReactNode;
}

export default function ParallaxFeature({ imageUrl, children }: ParallaxFeatureProps) {
  const featureRef = useRef<HTMLDivElement>(null);
  const opaqueRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const feature = featureRef.current;
    if (!feature) return;

    // INITIAL ZOOM SETUP
    const backgroundSize = window.getComputedStyle(feature).backgroundSize;
    const zoom = parseFloat(backgroundSize) / 100 || 2.5; // fallback if parsing fails
    let size = zoom * feature.offsetWidth;

    const handleScroll = () => {
      const fromTop = window.scrollY;

      const newSize = size - fromTop / 3;
      if (newSize > feature.offsetWidth) {
        feature.style.backgroundSize = `${newSize}px`;
        feature.style.webkitFilter = `blur(${fromTop / 100}px)`;
        // faster fade as requested earlier
        feature.style.opacity = Math.max(1 - fromTop / 400, 0).toString();
      } else {
        // ensure we at least keep a sensible background size
        feature.style.backgroundSize = `${feature.offsetWidth}px`;
      }

      // For non-Chrome/Safari browsers: control the opaque overlay (if present)
      if (opaqueRef.current) {
        opaqueRef.current.style.opacity = Math.min(fromTop / 5000, 0.6).toString();
      }

      // optional: lightly tint content background as you scroll (keeps text readable)
      const contentEl = document.querySelector(".parallax-content");
      if (contentEl) {
        const bgOpacity = Math.min(fromTop / 800, 0.3);
        (contentEl as HTMLElement).style.background = `rgba(0,0,0,${bgOpacity})`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
    const isSafari = /Safari/.test(navigator.userAgent) && /Apple Computer/.test(navigator.vendor);

    if (!isChrome && !isSafari && featureRef.current) {
      const div = document.createElement("div");
      div.className = "opaque";
      opaqueRef.current = div;
      featureRef.current.appendChild(div);
    }

    return () => {
      // cleanup appended node if component unmounts
      if (opaqueRef.current && featureRef.current && featureRef.current.contains(opaqueRef.current)) {
        featureRef.current.removeChild(opaqueRef.current);
      }
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        html,
        body {
          padding: 0;
          margin: 0;
          background: #232323;
          color: #fff;
        }
      `}</style>
      <div className="flex justify-center p-8">
        <div className="relative overflow-hidden w-full max-w-4xl rounded-[22px] shadow-[0_10px_35px_rgba(0,0,0,0.45)] bg-[#1a1a1a]">
          <div
            ref={featureRef}
            className="fixed top-0 z-0 w-full bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${imageUrl}')`,
              paddingTop: "50%",
              backgroundSize: "250%",
              boxShadow: "0 -50px 20px -20px #232323 inset",
              transition: "background-size 0.15s linear, opacity 0.2s linear, filter 0.2s linear",
            }}
          />
          <div className="parallax-content relative z-10 w-[90%] mx-auto pt-[45%] bg-transparent p-8 md:w-[60%] md:pt-[35%]">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}


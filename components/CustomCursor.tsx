"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e: MouseEvent) => {
      cursor.animate(
        {
          left: `${e.clientX}px`,
          top: `${e.clientY}px`,
        },
        {
          duration: 200,
          easing: "ease-out",
          fill: "forwards",
        }
      );
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor"></div>
      <style jsx global>{`
        html,
        body,
        *,
        *::before,
        *::after {
          cursor: none !important;
        }
        a,
        button,
        [role="button"],
        input,
        textarea,
        select {
          cursor: none !important;
        }
        .custom-cursor {
          position: fixed;
          left: 0;
          top: 0;
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          pointer-events: none;
          z-index: 999999;
          filter: drop-shadow(0 0 10px white) drop-shadow(0 0 20px rgba(255, 255, 255, 0.5));
          transform: translate(-50%, -50%);
        }
      `}</style>
    </>
  );
}


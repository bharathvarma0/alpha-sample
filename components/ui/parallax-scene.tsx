"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

interface ParallaxSceneProps {
  title?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export function ParallaxScene({ 
  title = "Journey", 
  buttonText = "Discover more",
  onButtonClick 
}: ParallaxSceneProps) {
  const [background, setBackground] = useState(20);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const mountain3 = useRef<HTMLImageElement>(null);
  const mountain2 = useRef<HTMLImageElement>(null);
  const mountain1 = useRef<HTMLImageElement>(null);
  const cloudsBottom = useRef<HTMLImageElement>(null);
  const cloudsLeft = useRef<HTMLImageElement>(null);
  const cloudsRight = useRef<HTMLImageElement>(null);
  const stars = useRef<HTMLImageElement>(null);
  const sun = useRef<HTMLImageElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      const tl = gsap.timeline({
        defaults: { duration: 1 },
        scrollTrigger: {
          trigger: parallaxRef.current,
          start: "top top",
          end: "5000 bottom",
          scrub: true,
          pin: true,
          onUpdate: (self) => {
            setBackground(Math.ceil(self.progress * 100 + 20));
          },
        },
      });
      
      tl.to(mountain3.current, { y: "-=80" }, 0);
      tl.to(mountain2.current, { y: "-=30" }, 0);
      tl.to(mountain1.current, { y: "+=50" }, 0);
      tl.to(stars.current, { top: 0 }, 0.5);
      tl.to(cloudsBottom.current, { opacity: 0, duration: 0.5 }, 0);
      tl.to(cloudsLeft.current, { x: "-20%", opacity: 0 }, 0);
      tl.to(cloudsRight.current, { x: "20%", opacity: 0 }, 0);
      tl.to(sun.current, { y: "+=210" }, 0);
      tl.to(copy.current, { y: "-250%", opacity: 1 }, 0);
      tl.to(btn.current, { opacity: 1 }, 1.5);
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="parallax-outer overflow-hidden">
      <div
        ref={parallaxRef}
        style={{
          background: `linear-gradient(#0a0a1a, #1a1a2e ${background}%, #16213e, #0f3460)`,
        }}
        className="parallax relative h-[110vh] w-full"
      >
        <img
          ref={mountain3}
          src="/parallax/mountain-3.svg"
          alt="Mountain 3"
          className="parallax-image absolute bottom-0 w-full z-[3]"
        />
        <img
          ref={mountain2}
          src="/parallax/mountain-2.svg"
          alt="Mountain 2"
          className="parallax-image absolute bottom-5 w-full z-[2]"
        />
        <img
          ref={mountain1}
          src="/parallax/mountain-1.svg"
          alt="Mountain 1"
          className="parallax-image absolute bottom-10 w-full z-[1]"
        />
        <img
          ref={sun}
          src="/parallax/sun.svg"
          alt="Sun"
          className="parallax-image absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%]"
        />
        <img
          ref={cloudsBottom}
          src="/parallax/cloud-bottom.svg"
          alt="Clouds Bottom"
          className="parallax-image absolute bottom-0 w-full"
        />
        <img
          ref={cloudsLeft}
          src="/parallax/clouds-left.svg"
          alt="Clouds Left"
          className="parallax-image absolute left-0 w-[20%]"
        />
        <img
          ref={cloudsRight}
          src="/parallax/clouds-right.svg"
          alt="Clouds Right"
          className="parallax-image absolute right-0 w-[20%]"
        />
        <img
          ref={stars}
          src="/parallax/stars.svg"
          alt="Stars"
          className="parallax-image absolute -top-[550px] left-0 w-full"
        />
        <div
          ref={copy}
          className="copy absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 text-[#e4e4e4] flex flex-col items-center justify-center opacity-0"
        >
          <h1 className="text-[10rem] font-bold">{title}</h1>
          <span
            ref={btn}
            onClick={onButtonClick}
            className="bg-[#e4e4e4] text-[#0a0a1a] px-4 py-4 font-extrabold rounded-lg opacity-0 cursor-pointer hover:bg-[#d4d4d4] transition-colors"
          >
            {buttonText}
          </span>
        </div>
      </div>
    </div>
  );
}


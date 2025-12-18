"use client";

import React from "react";
import { ParallaxScene } from "../ui/parallax-scene";
import { useRouter } from "next/navigation";

export function JourneySection() {
  const router = useRouter();

  return (
    <section className="relative bg-black">
      <ParallaxScene
        title="Our Journey"
        buttonText="View Our Work"
        onButtonClick={() => {
          router.push("/portfolio");
        }}
      />
    </section>
  );
}


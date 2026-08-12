"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const sliderImages = ["/agawood.webp", "/greenhouse.webp", "/mango_farm.webp"];

export function HeroImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderImages.length);
    }, 3600);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[320px] overflow-hidden rounded-[28px] border border-white/15 sm:h-[420px]">
      {sliderImages.map((src, index) => (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            activeIndex === index ? "opacity-100" : "opacity-0"
          }`}
          key={src}
        >
          <Image
            alt="Farmer caring for plants"
            className={`object-cover ${activeIndex === index ? "slider-turn" : ""}`}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 48vw"
            src={src}
          />
        </div>
      ))}

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
        {sliderImages.map((src, index) => (
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition ${
              activeIndex === index ? "bg-white" : "bg-white/45"
            }`}
            key={`${src}-dot`}
          />
        ))}
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";

const pairs = [
  { caption: "The container house", wide: "/images/property/bedroom.jpg", tall: "/images/property/container-entrance.jpg" },
  { caption: "Inside the bedroom", wide: "/images/property/bedroom-side.jpg", tall: "/images/property/bedroom-window.jpg" },
  { caption: "Across the farm", wide: "/images/hero/farm-aerial.jpg", tall: "/images/gallery/guava-fruit.jpg" },
  { caption: "Evenings on the lawn", wide: "/images/gallery/farm-dusk.jpg", tall: "/images/gallery/lit-tree-night.jpg" },
];

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const move = (by: number) => setActive(i => (i + by + pairs.length) % pairs.length);
  const current = pairs[active];
  const arrow = "size-10 sm:size-11 rounded-full border border-[#284634]/35 grid place-items-center hover:bg-[#244735] hover:text-white transition-colors";

  return (
    <div className="max-lg:-order-1 min-w-0" role="region" aria-roledescription="carousel" aria-label="Farm photographs">
      <div className="grid grid-cols-[1.72fr_1fr] gap-2 sm:gap-3 aspect-[1.65] sm:aspect-[2.05] lg:aspect-[1.62]">
        {[current.wide, current.tall].map((src, i) => (
          <Link key={src} href={active < 2 ? "/accommodation" : "/gallery"} className="relative rounded-[5px] overflow-hidden bg-[#e8e6dd] group">
            <Image src={src} alt={galleryImages.find(p => p.src === src)?.alt ?? current.caption}
              fill sizes={i ? "(min-width: 1024px) 21vw, 34vw" : "(min-width: 1024px) 36vw, 57vw"}
              preload={active === 0} loading={active === 0 ? undefined : "eager"}
              className="object-cover motion-safe:transition-transform duration-700 motion-safe:group-hover:scale-[1.025]" />
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 mt-3 lg:mt-4">
        <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-[#4d594c]" aria-live="polite" aria-atomic="true">
          <span className="tabular-nums text-xs tracking-wider">0{active + 1} / 0{pairs.length}</span>
          <span className="w-9 hidden sm:inline border-t border-[#969c89]" />
          <span>{current.caption}</span>
        </div>
        <div className="flex gap-2">
          <button className={arrow} onClick={() => move(-1)} aria-label="Previous photo pair"><ArrowLeft size={18} /></button>
          <button className={arrow} onClick={() => move(1)} aria-label="Next photo pair"><ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}

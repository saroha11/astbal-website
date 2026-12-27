"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const images = [
  { src: "/images/property/container-entrance.jpg", alt: "Our Labrador in the doorway of the container house", span: "row-span-2", href: "/pet-friendly-farm-stay-near-delhi" },
  { src: "/images/gallery/chestnut-gallop.jpg", alt: "Chestnut horse galloping in the arena", span: "" },
  { src: "/images/gallery/farm-dusk.jpg", alt: "The lawn and farmhouse at dusk", span: "" },
  { src: "/images/experiences/guava-orchard.jpg", alt: "Guava Orchard", span: "row-span-2" },
  { src: "/images/property/bedroom.jpg", alt: "The queen bedroom inside the container house", span: "", href: "/accommodation" },
  { src: "/images/gallery/horse-white.jpg", alt: "White Horse", span: "" },
];

export default function GalleryPreview() {
  return (
    <section className="py-16 sm:py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10 sm:mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-green-600 font-semibold text-xs sm:text-sm uppercase tracking-widest"
            >
              A Glimpse
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 text-stone-900" style={{ fontFamily: "var(--font-heading)" }}
            >
              Life at ASTBAL
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Link href="/gallery" className="hidden sm:inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors group text-sm">
              View Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[170px] sm:auto-rows-[210px]">
          {images.map((img, index) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={`relative rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <Link href={img.href ?? "/gallery"} className="absolute inset-0 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white">
                <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 1023px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/gallery" className="inline-flex items-center gap-2 text-green-600 font-semibold text-sm">
            View Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

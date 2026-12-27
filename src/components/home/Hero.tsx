import Link from "next/link";
import { ArrowUpRight, MapPin, Users, PawPrint } from "lucide-react";
import pricing from "@/data/pricing.json";
import HeroSlideshow from "./HeroSlideshow";

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1600px] px-[5%] pt-6 lg:pt-[4vw] pb-11 lg:pb-[4vw] grid gap-6 lg:gap-0 lg:grid-cols-[38%_62%] items-center">
      <div className="sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-x-8 lg:pr-7 lg:pb-12">
        <p className="flex items-center gap-2.5 sm:max-lg:col-span-2 text-[#6f593b] text-[11px] uppercase tracking-[0.2em] font-semibold">
          <MapPin size={15} strokeWidth={1.7} /> Haryana, India
        </p>
        <h1 className="my-4 lg:my-6 text-[clamp(2.85rem,12.5vw,4rem)] lg:text-[clamp(3.65rem,5.9vw,5.9rem)] leading-[1.04] tracking-[-0.05em]">
          A farm stay<br /><em className="text-[#62704a] font-normal">near Delhi.</em>
        </h1>
        <p className="text-[15px] lg:text-[17px] leading-[1.7] text-[#4c584e] max-w-[36ch] sm:max-lg:self-center">
          Stay in a container house among horses and guava trees. The whole farm is yours, just an hour from Delhi.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-sm">
          <span className="flex items-center gap-2"><Users size={17} />Up to {pricing.accommodation.maxGuests} guests</span>
          <Link className="flex items-center gap-2 hover:underline underline-offset-4" href="/pet-friendly-farm-stay-near-delhi"><PawPrint size={17} />Pets welcome</Link>
        </div>
        <Link href="/accommodation" className="mt-6 lg:mt-9 justify-self-start inline-flex gap-5 items-center text-[15px] font-semibold border-b pb-1 hover:text-[#62704a]">
          Explore the stay <ArrowUpRight size={18} />
        </Link>
      </div>
      <HeroSlideshow />
    </section>
  );
}

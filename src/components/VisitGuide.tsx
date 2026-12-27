import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface VisitGuideProps {
  title: string;
  intro: string;
  image: { url: string; alt: string; position?: string };
  question: string;
  sections: { heading: string; text: string; detail?: string }[];
  related: { href: string; label: string };
}

export default function VisitGuide({ title, intro, image, question, sections, related }: VisitGuideProps) {
  return (
    <article className="mx-auto max-w-6xl px-5 pt-24 pb-20 sm:px-8 lg:pt-32">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <Link href="/" className="text-sm font-semibold text-green-700 hover:underline">ASTBAL Farm &amp; Retreat</Link>
          <h1 className="mt-4 mb-5 text-4xl sm:text-5xl font-bold leading-tight text-stone-900" style={{ fontFamily: "var(--font-heading)" }}>
            {title}
          </h1>
          <p className="text-stone-600 leading-relaxed sm:text-lg">{intro}</p>
          <Link href="/book" className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800">
            Check dates <ArrowRight size={17} />
          </Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={image.url} alt={image.alt} fill preload style={{ objectPosition: image.position }} sizes="(min-width: 1024px) 512px, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-12 grid gap-8 border-y border-stone-200 py-10 md:grid-cols-3">
        {sections.map(({ heading, text, detail }) => (
          <section key={heading}>
            <h2 className="text-xl font-bold text-stone-900" style={{ fontFamily: "var(--font-heading)" }}>{heading}</h2>
            {detail && <p className="mt-2 text-sm font-semibold text-green-700">{detail}</p>}
            <p className="mt-3 leading-relaxed text-stone-600">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-5 text-green-800 font-semibold">
        <a className="inline-flex items-center gap-2 hover:underline" href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(question)}`}>
          <MessageCircle size={18} /> Ask us on WhatsApp
        </a>
        <Link className="hover:underline" href="/accommodation">See the container house</Link>
        <Link className="hover:underline" href={related.href}>{related.label}</Link>
      </div>
    </article>
  );
}

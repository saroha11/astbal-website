import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/layout/PageHero";

export interface LandingPageContent {
  heroImage: string;
  title: string;
  subtitle: string;
  intro: string[];
  sections: { heading: string; text: string; points?: string[]; image?: { src: string; alt: string } }[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  cta: string;
}

// Search landing page: a hero, a few text sections, FAQs (also sent to Google as FAQ structured data)
// and links to related pages. Keep every sentence true: nothing here may promise more than the farm offers.
export default function LandingPage({ content }: { content: LandingPageContent }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero image={content.heroImage} title={content.title} subtitle={content.subtitle} />

      <section className="py-12 sm:py-16 bg-stone-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {content.intro.map((p) => (
            <p key={p} className="text-stone-600 leading-relaxed text-base sm:text-lg">
              {p}
            </p>
          ))}
        </div>
      </section>

      {content.sections.map((s, i) => (
        <section key={s.heading} className={`py-12 sm:py-16 ${i % 2 === 0 ? "bg-white" : "bg-stone-50"}`}>
          <div
            className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 items-center ${
              s.image ? "lg:grid-cols-2 lg:gap-12" : ""
            }`}
          >
            {s.image && (
              <div className={`relative h-60 sm:h-80 rounded-2xl overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={s.image.src} alt={s.image.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            )}
            <div>
              <h2
                className="text-2xl sm:text-3xl font-bold text-stone-900 mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {s.heading}
              </h2>
              <p className="text-stone-600 leading-relaxed mb-4">{s.text}</p>
              {s.points && (
                <ul className="space-y-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm sm:text-base text-stone-600">
                      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-1" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl sm:text-3xl font-bold text-stone-900 mb-6 text-center"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Common Questions
          </h2>
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {content.faqs.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer list-none font-semibold text-stone-900">
                  <h3 className="text-base sm:text-lg">{f.q}</h3>
                </summary>
                <p className="mt-2 text-stone-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-green-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {content.cta}
          </h2>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-white text-green-700 px-7 py-3.5 rounded-full font-semibold hover:bg-stone-50 transition-colors shadow-lg"
          >
            Check Dates &amp; Book <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-6 text-white/80 text-sm">
            Also see:{" "}
            {content.related.map((r, i) => (
              <span key={r.href}>
                {i > 0 && " · "}
                <Link href={r.href} className="underline hover:text-white">
                  {r.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}

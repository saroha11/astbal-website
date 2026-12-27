import Hero from "@/components/home/Hero";
import ExperienceShowcase from "@/components/home/ExperienceShowcase";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import { faqs } from "@/data/faqs";

// FAQ structured data (matches the visible FAQ section)
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="home-page bg-[#faf9f3] text-[#203e30] pt-16 lg:pt-20">
        <Hero />
        <ExperienceShowcase />
        <Testimonials />
        <FAQ />
      </div>
    </>
  );
}

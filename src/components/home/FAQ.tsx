import Link from "next/link";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { siteConfig } from "@/data/siteConfig";

export default function FAQ() {
  return (
    <section className="mx-auto max-w-[1600px] px-[5%] py-14 lg:py-24 grid lg:grid-cols-[38%_62%] gap-y-8">
      <div className="lg:pr-12">
        <h2 className="text-4xl sm:text-5xl tracking-[-0.045em]">Plan your stay</h2>
        <p className="text-[#505d50] leading-relaxed mt-5 max-w-[34ch]">
          Send a booking request with your dates. We’ll confirm on WhatsApp before you pay.
        </p>
        <div className="flex flex-wrap items-center gap-6 mt-6 text-sm font-medium">
          <a href={`https://wa.me/${siteConfig.whatsapp}`} data-track-location="home_faq" className="inline-flex items-center gap-2 hover:underline">
            <MessageCircle size={18} /> WhatsApp us
          </a>
          <Link href="/contact" className="inline-flex items-center gap-2 hover:underline">Directions <ArrowUpRight size={16} /></Link>
        </div>
      </div>
      <div className="divide-y divide-[#d7dace] border-y border-[#d7dace]">
        {faqs.map(f => (
          <details key={f.q} className="group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-5 font-medium py-5 [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={19} className="shrink-0 group-open:rotate-45" />
            </summary>
            <p className="pb-6 text-[#505d50] leading-relaxed max-w-[65ch]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

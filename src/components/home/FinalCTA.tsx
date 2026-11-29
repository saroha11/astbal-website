import { MessageCircle } from "lucide-react";
import { BookNowButton } from "@/components/booking/BookingDialog";
import { siteConfig } from "@/data/siteConfig";

// Closing prompt after the FAQ: guests who read to the end should not have to scroll back up to book.
export default function FinalCTA() {
  return (
    <section className="py-14 sm:py-20 bg-green-700">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
          Ready for a weekend on the farm?
        </h2>
        <p className="text-white/85 mb-7">
          Pick your dates to see the price. No payment until we confirm on WhatsApp, and free cancellation up to 48 hours
          before check-in.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <BookNowButton
            location="final_cta"
            className="w-full sm:w-auto bg-white text-green-800 px-9 py-4 rounded-full text-lg font-semibold hover:bg-stone-50 transition-colors shadow-xl"
          >
            Check Dates
          </BookNowButton>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi ASTBAL! I have a question about a stay.")}`}
            target="_blank"
            rel="noopener noreferrer"
            data-track-location="final_cta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 text-white border border-white/40 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/25 transition-colors"
          >
            <MessageCircle className="w-5 h-5" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

import { siteConfig } from "@/data/siteConfig";

export default function AvailabilityError({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-700">
      <p>We couldn’t check availability. Please try again or ask us about your dates.</p>
      <div className="mt-3 flex flex-wrap gap-4 font-semibold text-green-800">
        <button type="button" onClick={retry} className="underline">Try again</button>
        <a href={`https://wa.me/${siteConfig.whatsapp}?text=Can%20you%20check%20my%20dates%3F`} className="underline">Ask on WhatsApp</a>
      </div>
    </div>
  );
}

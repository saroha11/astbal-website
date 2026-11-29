import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LandingPage, { type LandingPageContent } from "@/components/seo/LandingPage";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = pageMetadata(
  "/weekend-getaway-near-delhi",
  "Weekend Getaway Near Delhi: Private Farm Stay",
  "Weekend getaway near Delhi, Gurgaon and Faridabad: a private farm stay with horse riding, guava orchard, bonfire nights and pets welcome."
);

const content: LandingPageContent = {
  heroImage: "/images/hero/farm-aerial.jpg",
  title: "Weekend Getaway Near Delhi",
  subtitle: "A private farm stay about an hour from Delhi NCR, for one group at a time",
  intro: [
    "Looking for an outing near Delhi that is quiet, green and easy to reach? ASTBAL is a private farm stay in Haryana where your group gets the whole property: a container house, lawns, a guava orchard, a kitchen garden and open fields.",
    "It suits friends, families, couples, birthdays and small celebrations, and pets are welcome.",
  ],
  sections: [
    {
      heading: "How far is it from Delhi, Gurgaon and Faridabad?",
      text: "Drive times are approximate and depend on traffic.",
      points: [...siteConfig.directions],
      image: { src: "/images/gallery/farm-walkway.jpg", alt: "Walkway through ASTBAL farm" },
    },
    {
      heading: "A simple weekend plan",
      text: `Check in from ${siteConfig.checkIn.label} on Saturday, ride horses or take a guided farm tour, pick guavas in season, and finish with a bonfire and an optional farm-to-table dinner. Check-out is by ${siteConfig.checkOut.label}, so Sunday can stay slow.`,
      points: [
        "Horse riding and time with the horses",
        "Guided farm tour in the mornings and evenings",
        "Guava orchard (seasonal) and kitchen garden",
        "Pottery, bonfire nights and farm-to-table meals",
      ],
      image: { src: "/images/gallery/night-garden.jpg", alt: "Garden at ASTBAL farm lit up at night" },
    },
    {
      heading: "Private, calm and pet friendly",
      text: "We host one group at a time, so there are no other guests to share the farm with. Our own friendly dogs live here too, and yours are welcome. Add your dates on the booking page to see the price for your group.",
    },
  ],
  faqs: [
    {
      q: "Is ASTBAL a good weekend getaway from Delhi?",
      a: "Yes. It is about an hour from Delhi and around 45 minutes from Gurgaon. Arrive on Saturday afternoon for horse riding and a bonfire, and head home on Sunday morning.",
    },
    {
      q: "Is the farm private?",
      a: "Yes. We host one group at a time, so the whole property is just for your group during your stay.",
    },
    {
      q: "Are pets allowed?",
      a: "Yes, pets are welcome.",
    },
    {
      q: "How do I book and pay?",
      a: "Pick your dates and send a booking request. There is no payment at that point. We confirm on WhatsApp or email, then you pay by UPI or bank transfer. Cancellation is free up to 48 hours before check-in.",
    },
  ],
  related: [
    { href: "/horse-riding-near-delhi", label: "Horse riding near Delhi" },
    { href: "/accommodation", label: "The container house" },
    { href: "/contact", label: "Contact & directions" },
  ],
  cta: "Plan your weekend at ASTBAL",
};

export default function WeekendGetawayNearDelhiPage() {
  return <LandingPage content={content} />;
}

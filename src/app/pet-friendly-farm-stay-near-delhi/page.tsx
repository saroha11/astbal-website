import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LandingPage, { type LandingPageContent } from "@/components/seo/LandingPage";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = pageMetadata(
  "/pet-friendly-farm-stay-near-delhi",
  "Pet-Friendly Farm Stay Near Delhi",
  "A private, pet-friendly farm stay about an hour from Delhi. Bring your dog: open fields, lawns and the whole farm for your group alone."
);

const content: LandingPageContent = {
  heroImage: "/images/gallery/front-farm-view.jpg",
  title: "Pet-Friendly Farm Stay Near Delhi",
  subtitle: "Bring your dog to a private farm, about an hour from the city",
  intro: [
    "Finding a getaway near Delhi that welcomes pets is not easy. At ASTBAL, pets are welcome, and because we host only one group at a time, your dog shares the farm with your group and our own friendly dogs, not with strangers.",
    "There are lawns and open fields to explore, and the whole property is private to your group during your stay.",
  ],
  sections: [
    {
      heading: "Space for your dog to run",
      text: "The farm has lawns, fields and walkways around the container house. Our own Labradors and Indian dogs live here, are friendly, and love company and games of fetch.",
      image: { src: "/images/dogs/labrador.jpg", alt: "Labrador at ASTBAL farm" },
    },
    {
      heading: "A private stay, so no crowded common areas",
      text: "Only one group stays at a time. You do not share the property with other guests, which makes it calmer for pets and for people.",
    },
    {
      heading: "Plenty for the humans too",
      text: "Between walks, you can ride horses with our trainer, pick guavas in season, join a guided farm tour, try pottery, and finish the day at a bonfire.",
      points: [
        "Horse riding and time with the horses",
        "Guided farm tour in the mornings and evenings",
        "Guava orchard (seasonal) and kitchen garden",
        `Check-in from ${siteConfig.checkIn.label}, check-out by ${siteConfig.checkOut.label}`,
      ],
      image: { src: "/images/gallery/container-garden.jpg", alt: "Container house and garden at ASTBAL" },
    },
  ],
  faqs: [
    {
      q: "Are pets allowed at ASTBAL?",
      a: "Yes, pets are welcome. Our own friendly dogs live on the farm too.",
    },
    {
      q: "Is the farm private?",
      a: "Yes. We host one group at a time, so the entire property is for your group during your stay.",
    },
    {
      q: "How far is it from Delhi?",
      a: "About an hour's drive from Delhi, in Haryana, and around 45 minutes from Gurgaon.",
    },
    {
      q: "Should I tell you I am bringing a pet?",
      a: "Yes, please mention it in your booking request or message us on WhatsApp so we can plan for you.",
    },
  ],
  related: [
    { href: "/weekend-getaway-near-delhi", label: "Weekend getaway near Delhi" },
    { href: "/horse-riding-near-delhi", label: "Horse riding near Delhi" },
    { href: "/accommodation", label: "The container house" },
  ],
  cta: "Bring the whole family, paws included",
};

export default function PetFriendlyFarmStayPage() {
  return <LandingPage content={content} />;
}

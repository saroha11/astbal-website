import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LandingPage, { type LandingPageContent } from "@/components/seo/LandingPage";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = pageMetadata(
  "/birthday-party-farm-near-delhi",
  "Birthday & Group Celebration Farm Near Delhi",
  "Celebrate a birthday or get-together at a private farm about an hour from Delhi. The whole property for your group, with bonfire, horses and meals."
);

const content: LandingPageContent = {
  heroImage: "/images/gallery/lawn-lamps-night.jpg",
  title: "Birthdays & Celebrations at a Private Farm Near Delhi",
  subtitle: "The whole farm for your group, about an hour from Delhi NCR",
  intro: [
    "Celebrations are welcome at ASTBAL. Because we host one group at a time, your birthday or get-together has the whole property to itself: lawns, a container house, an orchard and open fields.",
    "Tell us your plans when you book and we will help you get set up.",
  ],
  sections: [
    {
      heading: "Why a private farm works for a celebration",
      text: "No other guests share the property, so your group can be as relaxed and lively as it likes within the farm. There is room outdoors for everyone, and activities to keep all ages busy.",
      points: [
        "One group at a time: the entire property is yours",
        "Lawns and open fields for games and gatherings",
        "Bonfire nights and optional farm-to-table dinner",
        "Pets welcome",
      ],
      image: { src: "/images/gallery/night-lawn.jpg", alt: "Lawn at ASTBAL farm at night" },
    },
    {
      heading: "Things to do together",
      text: "Mix and match activities through the day. Horse riding, a guided farm tour, pottery and guava picking in season all work well for groups, and children enjoy the kitchen garden and the dogs.",
      image: { src: "/images/gallery/horse-pair.jpg", alt: "Horses at ASTBAL farm" },
    },
    {
      heading: "Easy to reach",
      text: "Drive times are approximate and depend on traffic.",
      points: [...siteConfig.directions],
    },
  ],
  faqs: [
    {
      q: "Can we celebrate a birthday or have a party at ASTBAL?",
      a: "Yes, celebrations and parties are welcome. Tell us your plans when you book and we will help you get set up.",
    },
    {
      q: "Will other guests be there?",
      a: "No. We host one group at a time, so the entire property is just for your group.",
    },
    {
      q: "How many guests can stay?",
      a: "Add your dates and number of guests on the booking page to see the details and price for your group.",
    },
    {
      q: "How do I book?",
      a: "Pick your dates and send a booking request. There is no payment at that point. We confirm on WhatsApp or email, then you pay by UPI or bank transfer. Cancellation is free up to 48 hours before check-in.",
    },
  ],
  related: [
    { href: "/weekend-getaway-near-delhi", label: "Weekend getaway near Delhi" },
    { href: "/pet-friendly-farm-stay-near-delhi", label: "Pet-friendly farm stay" },
    { href: "/contact", label: "Contact us" },
  ],
  cta: "Plan your celebration at ASTBAL",
};

export default function BirthdayPartyFarmPage() {
  return <LandingPage content={content} />;
}

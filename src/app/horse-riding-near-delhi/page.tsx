import { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LandingPage, { type LandingPageContent } from "@/components/seo/LandingPage";

export const metadata: Metadata = pageMetadata(
  "/horse-riding-near-delhi",
  "Horse Riding Near Delhi: Lessons & Rides",
  "Horse riding near Delhi on a private Haryana farm: beginner lessons in a training arena, leisure rides through the fields and time with the horses."
);

const content: LandingPageContent = {
  heroImage: "/images/gallery/sunset-arena.jpg",
  title: "Horse Riding Near Delhi",
  subtitle: "Lessons and leisure rides on a private farm, about an hour from the city",
  intro: [
    "ASTBAL is a private farm in Haryana, about an hour's drive from Delhi, with its own stable of well-trained horses. You can ride here whether you have never touched a horse or already ride.",
    "Riding is part of a farm stay, so you can combine it with a night in our container house, a bonfire and farm-to-table meals, instead of making a rushed day trip.",
  ],
  sections: [
    {
      heading: "Riding lessons in our training arena",
      text: "Learn in a training arena with the latest equipment and an experienced trainer with you throughout. Beginners get a safety briefing first, and lessons suit first-timers as well as people who already ride.",
      points: [
        "Training arena with the latest equipment",
        "Experienced trainer throughout",
        "Beginners and experienced riders welcome",
      ],
      image: { src: "/images/gallery/rider-trot.jpg", alt: "Rider trotting in the ASTBAL training arena" },
    },
    {
      heading: "Leisure horse ride through the fields",
      text: "Prefer something relaxed? On a leisure ride you sit on the horse and our trainer leads it through the fields around the farm. It works well for families and for kids.",
      image: { src: "/images/gallery/rider-arena.jpg", alt: "Leisure horse ride at ASTBAL farm" },
    },
    {
      heading: "More time with the horses",
      text: "You do not have to ride to enjoy the horses. Guests can take photos with them, learn the daily routine of feeding and grooming, and learn about the different horse breeds.",
      points: ["Photos with the horses", "Feeding and grooming routine", "Lessons on horse breeds"],
      image: { src: "/images/gallery/horse-white.jpg", alt: "White horse at ASTBAL farm" },
    },
    {
      heading: "Stay the night, not just the hour",
      text: "ASTBAL is booked by one group at a time, so the whole farm is yours: the container house, lawns, guava orchard and fields. Pets are welcome. Add dates on the booking page to see prices for your group.",
    },
  ],
  faqs: [
    {
      q: "Can beginners go horse riding at ASTBAL?",
      a: "Yes. Take a riding lesson in the training arena with an experienced trainer, or choose a leisure ride where our trainer leads the horse. Beginners get a safety briefing first.",
    },
    {
      q: "How far is the farm from Delhi?",
      a: "About an hour's drive from Delhi, in Haryana. It is around 45 minutes from Gurgaon. We can send directions on WhatsApp.",
    },
    {
      q: "How do I add horse riding to my visit?",
      a: "Horse rides are an optional add-on: choose them while booking or add them at the farm. If you have questions about timings, message us on WhatsApp.",
    },
    {
      q: "Is it suitable for children?",
      a: "Yes. The leisure ride, where the trainer leads the horse, and time with the horses on the ground both work well for kids and families.",
    },
  ],
  related: [
    { href: "/weekend-getaway-near-delhi", label: "Weekend getaway near Delhi" },
    { href: "/experiences", label: "All experiences" },
    { href: "/accommodation", label: "The container house" },
  ],
  cta: "Ride, stay and unwind",
};

export default function HorseRidingNearDelhiPage() {
  return <LandingPage content={content} />;
}

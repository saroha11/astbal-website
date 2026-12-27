import VisitGuide from "@/components/VisitGuide";
import pricing from "@/data/pricing.json";
import { pageMetadata } from "@/lib/seo";

const image = { url: "/images/gallery/rider-trot.jpg", alt: "A rider trotting in the ASTBAL training arena" };
export const metadata = pageMetadata(
  "/horse-riding-near-delhi",
  "Horse Riding Near Delhi | Lessons & Guided Rides",
  "Compare a riding lesson in the arena with a trainer-led ride through the fields. Both are optional activities during a private farm stay in Haryana.",
  image,
);

export default function HorseRidingPage() {
  return (
    <VisitGuide
      title="Horse riding near Delhi"
      intro="Want to learn to ride, or would you prefer a gentle ride through the fields? At our farm in Haryana, about an hour from Delhi, you can add either experience to your stay."
      image={image}
      sections={[
        {
          heading: "Learn in the arena",
          detail: pricing.addons.find(a => a.id === "horse-riding-lesson")?.duration,
          text: "Choose a lesson if you want to practise with an experienced trainer. Beginners start with a safety briefing. If you already ride, tell the trainer what you’d like to work on.",
        },
        {
          heading: "Ride through the fields",
          detail: pricing.addons.find(a => a.id === "leisure-ride")?.duration,
          text: "On the leisure ride, the trainer leads your horse through the fields. Choose this option if you’d like to see the farm from the saddle without taking a lesson.",
        },
        {
          heading: "Meet the horses",
          detail: "On the ground",
          text: "You can spend time with the horses even if you skip the ride. Ask the team about feeding and grooming, learn to tell the breeds apart or take a photo together.",
        },
      ]}
      question="Hi ASTBAL! I’d like to add horse riding to my stay. Can we discuss timings and riding experience?"
      related={{ href: "/experiences", label: "Explore other farm activities" }}
    />
  );
}

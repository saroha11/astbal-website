import VisitGuide from "@/components/VisitGuide";
import pricing from "@/data/pricing.json";
import { siteConfig } from "@/data/siteConfig";
import { pageMetadata } from "@/lib/seo";

const image = { url: "/images/property/container-entrance.jpg", alt: "Our Labrador waiting in the doorway of the container house", position: "center 74%" };
export const metadata = pageMetadata(
  "/pet-friendly-farm-stay-near-delhi",
  "Pet-Friendly Farm Stay Near Delhi",
  "Bring your dog to a private farm in Haryana. See where you’ll sleep, meet the resident dogs and plan your arrival around the horses.",
  { url: image.url, alt: image.alt },
);

export default function PetFriendlyPage() {
  return (
    <VisitGuide
      title="A pet-friendly farm stay near Delhi"
      intro="That’s our Labrador at the door. Your dog is welcome at ASTBAL, a working farm in Haryana about an hour from Delhi. We host one group at a time, so you’ll have the lawn and container house to yourselves."
      image={image}
      sections={[
        {
          heading: "Before you arrive",
          text: "Tell us how many pets you’re bringing and how they respond to other dogs. If yours needs a little space, message us before booking so we can talk through the first meeting.",
        },
        {
          heading: "Around the farm",
          text: "Our dogs and horses live here too. Bring a lead for introductions and ask our team where to walk while the horses are using the arena or heading out into the fields.",
        },
        {
          heading: "Staying overnight",
          text: `The house has one bedroom with a queen bed, an attached bathroom and air conditioning. We host up to ${pricing.accommodation.maxGuests} guests. Check in from ${siteConfig.checkIn.label} and check out by ${siteConfig.checkOut.label}.`,
        },
      ]}
      question="Hi ASTBAL! I’m planning a stay with my dog. Can we discuss introductions to the farm dogs and where to walk?"
      related={{ href: "/gallery", label: "See the dogs and the farm" }}
    />
  );
}

import type { GalleryImage } from "@/types";

// Every photo on the site, shared by the Gallery page and the Stay page photo tour.
export const galleryCategories = ["All", "Videos", "Property", "Horses", "Dogs", "Orchard", "Nature"];

const L = { w: 800, h: 533 }; // landscape photos (3:2)
const P = { w: 800, h: 1200 }; // portrait photos (2:3)
const F = { w: 800, h: 600 }; // phone photos (4:3)

export const galleryImages: GalleryImage[] = [
  { src: "/images/property/bedroom.jpg", alt: "Queen bed, bedside plant and wardrobe in the container house", category: "Property", width: 1280, height: 960 },
  { src: "/images/property/container-entrance.jpg", alt: "Our Labrador at the bamboo-framed entrance to the container house", category: "Property", width: 960, height: 1280, position: "center 74%" },
  { src: "/images/gallery/lit-tree-night.jpg", alt: "The Lit-Up Tree by the Container House at Night", category: "Property", width: 600, height: 864 },
  { src: "/images/gallery/farm-dusk.jpg", alt: "The Lawn, Garden Path and Farmhouse at Dusk", category: "Property", width: 800, height: 450 },
  { src: "/images/property/bedroom-side.jpg", alt: "Bedroom seen from the doorway, with the queen bed and ceiling fan", category: "Property", width: 1280, height: 960 },
  { src: "/images/gallery/night-garden.jpg", alt: "The Garden Lit Up at Night", category: "Property", width: F.w, height: F.h },
  { src: "/images/gallery/container-night.jpg", alt: "The Container House at Night", category: "Property", width: F.w, height: F.h },
  { src: "/images/property/bedroom-window.jpg", alt: "Trees seen through the bedroom window beside the bed", category: "Property", width: 1280, height: 960 },
  { src: "/images/gallery/path-night.jpg", alt: "The Path Home at Night", category: "Property", width: F.w, height: F.h },
  { src: "/images/gallery/lawn-lamps-night.jpg", alt: "The Lawn under the Lamps", category: "Property", width: F.w, height: F.h },
  { src: "/images/gallery/night-lawn.jpg", alt: "The Container House Lawn at Night", category: "Property", width: 600, height: 800 },
  { src: "/images/gallery/entrance-path.jpg", alt: "Path to the Container House", category: "Property", width: F.w, height: F.h },
  { src: "/images/property/container-front.jpg", alt: "The Container House with its New Hedge, Tree and Lights", category: "Property", width: F.w, height: F.h },
  { src: "/images/gallery/container-garden.jpg", alt: "The Container House Garden", category: "Property", width: F.w, height: F.h },
  { src: "/images/gallery/astbal-sign-clean.jpg", alt: "The ASTBAL Sign: No Hour of Life Is Wasted That Is Spent in the Saddle", category: "Property", width: 600, height: 836 },
  { src: "/images/property/container-house.jpg", alt: "Container House & Lawn Seating", category: "Property", width: L.w, height: L.h },
  { src: "/images/hero/farmhouse-luxury.jpg", alt: "Container House Lawn", category: "Property", width: L.w, height: L.h },
  { src: "/images/property/grass-bed.jpg", alt: "Outdoor Grass Bed Area", category: "Property", width: L.w, height: L.h },
  { src: "/images/property/farmhouse.jpg", alt: "Farmhouse & Parking", category: "Property", width: L.w, height: L.h },
  { src: "/images/experiences/horse-riding.jpg", alt: "Horse Rearing in the Arena", category: "Horses", width: P.w, height: P.h },
  { src: "/images/experiences/horse-arena.jpg", alt: "Riding Arena with Jumps", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/arena-wide.jpg", alt: "Riding Arena", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/riding-arena.jpg", alt: "Riding in the Arena", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/horse-saddled.jpg", alt: "Saddled Horse", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/horse-pair.jpg", alt: "Horses with Handlers", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/horse-white.jpg", alt: "White Horse", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/rider-trot.jpg", alt: "Riding Lesson in the Arena", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/white-horse-gallop.jpg", alt: "White Horse Galloping", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/rider-arena.jpg", alt: "Rider in the Jumping Arena", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/white-horse-portrait.jpg", alt: "Our White Horse", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/chestnut-gallop.jpg", alt: "Chestnut Horse Galloping", category: "Horses", width: L.w, height: L.h },
  { src: "/images/gallery/pony-running.jpg", alt: "Pony at Play", category: "Horses", width: P.w, height: P.h },
  { src: "/images/dogs/labrador.jpg", alt: "Our Labrador", category: "Dogs", width: P.w, height: P.h },
  { src: "/images/dogs/labrador-resting.jpg", alt: "Labrador Resting", category: "Dogs", width: L.w, height: L.h },
  { src: "/images/dogs/malinois.jpg", alt: "Our Malinois", category: "Dogs", width: P.w, height: P.h },
  { src: "/images/dogs/canine.jpg", alt: "Our Malinois at the Farm", category: "Dogs", width: P.w, height: P.h },
  { src: "/images/experiences/guava-orchard.jpg", alt: "Guava Orchard from Above", category: "Orchard", width: L.w, height: L.h },
  { src: "/images/gallery/guava-tree.jpg", alt: "Guava Tree Full of Fruit", category: "Orchard", width: 600, height: 800 },
  { src: "/images/gallery/guava-fruit.jpg", alt: "Guavas Ripening on the Tree", category: "Orchard", width: 600, height: 800 },
  { src: "/images/gallery/guava-bird.jpg", alt: "A Bird among the Guavas", category: "Orchard", width: 600, height: 800 },
  { src: "/images/experiences/kitchen-garden.jpg", alt: "Orchard Rows", category: "Orchard", width: L.w, height: L.h },
  { src: "/images/gallery/farm-walkway.jpg", alt: "Farm Walkway", category: "Nature", width: L.w, height: L.h },
  { src: "/images/gallery/sunset-arena.jpg", alt: "Sunset over the Arena", category: "Nature", width: F.w, height: F.h },
  { src: "/images/gallery/front-farm-view.jpg", alt: "Horses and Fields from the Farmhouse", category: "Nature", width: F.w, height: F.h },
  { src: "/images/gallery/farm-gate.jpg", alt: "Farm Gate", category: "Nature", width: L.w, height: L.h },
  // Videos: `src` is the poster frame shown in the grid, `video` plays in the viewer
  { src: "/videos/horse-ride-video.jpg", video: "/videos/horse-ride-video.mp4", alt: "Riding in the Arena (video)", category: "Horses", width: 720, height: 1292 },
  { src: "/videos/horses-field-video.jpg", video: "/videos/horses-field-video.mp4", alt: "Horses by the Fields (video)", category: "Horses", width: 1280, height: 722 },
  { src: "/videos/farm-walk-video.jpg", video: "/videos/farm-walk-video.mp4", alt: "A Walk around the Container House (video)", category: "Property", width: 720, height: 1280 },
  { src: "/videos/farm-aerial-video.jpg", video: "/videos/farm-aerial-video.mp4", alt: "The Farm from Above (video)", category: "Property", width: 1280, height: 720 },
  { src: "/videos/sunset-farm-video.jpg", video: "/videos/sunset-farm-video.mp4", alt: "Sunset over the Farm (video)", category: "Nature", width: 1280, height: 714 },
  { src: "/videos/dogs-play-video.jpg", video: "/videos/dogs-play-video.mp4", alt: "Our Dogs at Play (video)", category: "Dogs", width: 720, height: 800 },
];

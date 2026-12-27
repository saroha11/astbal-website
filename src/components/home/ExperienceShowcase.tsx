import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const activities = [
  { title: "Meet the horses", href: "/horse-riding-near-delhi", photo: "/images/gallery/chestnut-gallop.jpg", alt: "Chestnut horse galloping across the riding arena", text: "Take a lesson in the arena or let a trainer lead you through the fields." },
  { title: "Walk the orchard", href: "/experiences#guava-orchard", photo: "/images/gallery/guava-fruit.jpg", alt: "Green guavas ripening on a branch", text: "Follow the rows of guava trees and pick the fruit when it’s in season." },
  { title: "Try the potter’s wheel", href: "/experiences#pottery", photo: "/images/experiences/pottery.jpg", alt: "Hands shaping a clay pot on the wheel", text: "Sit down at the wheel and shape a small bowl or cup from wet clay." },
];

export default function ExperienceShowcase() {
  return (
    <section id="why-astbal" className="bg-[#eeefe5] scroll-mt-20">
      <div className="mx-auto max-w-[1600px] px-[5%] py-12 lg:py-20">
        <div className="flex flex-wrap items-baseline justify-between sm:pr-7 lg:pr-0 gap-4 mb-7 lg:mb-10">
          <h2 className="text-4xl sm:text-5xl tracking-[-0.045em]">Life on the farm</h2>
          <Link href="/experiences" className="inline-flex gap-3 items-center border-b pb-1 text-sm font-medium">All experiences <ArrowUpRight size={17} /></Link>
        </div>
        <div className="grid gap-8 md:gap-5 lg:gap-8 md:grid-cols-3">
          {activities.map(activity => (
            <Link key={activity.href} href={activity.href} className="group">
              <div className="relative aspect-[1.45] overflow-hidden rounded-[5px]">
                <Image src={activity.photo} alt={activity.alt} fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover motion-safe:transition-transform duration-700 motion-safe:group-hover:scale-105" />
              </div>
              <h3 className="mt-5 text-2xl lg:text-[28px] tracking-tight flex items-center justify-between">{activity.title}<ArrowUpRight className="shrink-0" size={19} /></h3>
              <p className="mt-2 text-[#505d50] text-[15px] leading-relaxed max-w-[42ch]">{activity.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

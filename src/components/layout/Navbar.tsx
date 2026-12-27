"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarDays } from "lucide-react";
import { BookNowButton } from "@/components/booking/BookingDialog";
import Wordmark from "./Wordmark";

const navLinks = [
  { href: "/accommodation", label: "Stay" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label="Main" className="fixed inset-x-0 top-0 z-50 bg-[#faf9f3] text-[#203e30] border-b border-[#203e30]/15">
      <div className="mx-auto max-w-[1600px] px-[5%] flex items-center justify-between h-16 lg:h-20">
        <div className="flex" onClick={() => setOpen(false)}><Wordmark /></div>
        <div className="flex items-center gap-1.5 sm:gap-4 lg:order-last">
          <div onClick={() => setOpen(false)}>
            <BookNowButton location="navbar" className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#244735] text-[#fffdf5] h-10 lg:h-11 px-4 sm:px-6 text-[13px] sm:text-sm font-medium hover:bg-[#365d48] transition-colors">
              <CalendarDays size={16} className="hidden sm:inline" /> Check dates
            </BookNowButton>
          </div>
          <button type="button" ref={toggle} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open} aria-controls="navigation-links" className="lg:hidden grid size-10 place-items-center">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div id="navigation-links" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-[#faf9f3] px-[5%] py-4 shadow-lg lg:static lg:flex lg:flex-row lg:gap-9 lg:p-0 lg:shadow-none`}>
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}
              onClick={() => setOpen(false)} className="py-3 text-[15px] lg:text-sm font-medium underline-offset-8 hover:underline aria-[current=page]:underline">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

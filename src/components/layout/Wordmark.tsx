import Link from "next/link";

// Drawn from the horse on the sign at the farm.
export default function Wordmark() {
  return (
    <Link href="/" aria-label="ASTBAL home" className="inline-flex shrink-0 items-center gap-1.5">
      <svg viewBox="0 0 76 66" aria-hidden="true" className="h-9 w-10 lg:w-14 lg:h-12" fill="currentColor">
        <path d="M1 52C15 52 21 35 29 27 24 35 18 52 1 52ZM12 54C31 46 30 17 53 10 34 11 28 25 12 25 23 28 30 22 37 19 28 29 25 45 12 54ZM23 19C31 10 41 5 49 8 38 8 32 13 23 19Z"/>
        <path d="M46 6Q52 4 56 7Q59 2 65 1Q66 6 62 10Q66 13 67 20L74 33Q76 37 72 40L68 43Q65 45 63 40C60 31 45 37 47 22Q48 30 55 31C67 34 63 45 70 39Q75 37 72 33L65 21Q64 14 59 10Q63 6 63 4Q59 5 57 10Q54 6 46 6ZM45 28C39 41 58 48 50 65 61 47 43 42 45 28ZM57 17Q61 16 62 21Z"/>
      </svg>
      <span className="font-heading text-[2.1rem] lg:text-[2.55rem] tracking-[-0.065em] leading-none">astbal</span>
    </Link>
  );
}

"use client";

import { usePathname } from "next/navigation";
import MobileBookingBar from "./MobileBookingBar";
import WhatsAppButton from "./WhatsAppButton";
import ChatAssistant from "./ChatAssistant";

export default function GuestActions({ chatEnabled }: { chatEnabled: boolean }) {
  const home = usePathname() === "/";
  return (
    <>
      {!home && <WhatsAppButton />}
      {!home && <MobileBookingBar />}
      {chatEnabled && <ChatAssistant compact={home} />}
    </>
  );
}

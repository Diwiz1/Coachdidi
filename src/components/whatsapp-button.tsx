"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { contact, whatsappLink } from "@/lib/data";

/** Floating WhatsApp button on every page: opens a chat with the official line. */
export function WhatsAppButton() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const text =
    pathname.startsWith("/shop") ? "Hello Coach Diddi, I'd like to place an order." :
    pathname.startsWith("/book") ? "Hello Coach Diddi, I'd like to book a session." :
    "Hello Coach Diddi, I have a question.";
  return (
    <motion.a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Coach Diddi on WhatsApp, ${contact.phone}`}
      initial={reduce ? false : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-24 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_15px_35px_-10px_rgb(0_0_0/0.45)] transition-[padding] duration-300 hover:pr-5 md:bottom-6 md:right-6"
    >
      <svg className="h-7 w-7" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
        <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.4c-2.1 0-4.1-.6-5.9-1.6l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.9 9.9 5.1 16 5.1S27 9.9 27 15.8s-4.9 10.6-11 10.6Zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6-.1-.2-.8-1.8-1-2.5-.3-.6-.5-.6-.8-.6h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.5-.3Z" />
      </svg>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[12rem] md:inline-block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}

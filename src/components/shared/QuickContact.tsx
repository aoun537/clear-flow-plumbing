"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, X, Send } from "lucide-react";
import { businessConfig } from "@/config/business";

const { contact, hours } = businessConfig;

/**
 * Floating quick-contact widget.
 *
 * Deliberately NOT a third-party live-chat script: those add 100–300KB of
 * blocking JS, need a human watching an inbox, and set cookies that pull you
 * into consent-banner territory. This gives the same one-tap outcome (call,
 * email, quote) with zero third-party weight.
 *
 * If you later want real chat, WhatsApp Business is the cheapest upgrade —
 * set `contact.whatsapp` in the config and the button appears automatically.
 */
export function QuickContact() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  // Only show once the hero (with its own form) is scrolled past, so we're not
  // competing with the primary CTA.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const actions = [
    {
      key: "call",
      label: hours.emergencyAvailable ? "Call — 24/7 line" : "Call us",
      sub: contact.phone.display,
      href: contact.phone.href,
      Icon: Phone,
      accent: "bg-emergency",
    },
    ...(contact.whatsapp
      ? [
          {
            key: "whatsapp",
            label: "WhatsApp",
            sub: "Message us",
            href: `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`,
            Icon: MessageCircle,
            accent: "bg-green-600",
          },
        ]
      : []),
    {
      key: "email",
      label: "Email",
      sub: contact.email,
      href: contact.emailHref,
      Icon: Mail,
      accent: "bg-ink",
    },
    {
      key: "quote",
      label: "Get a free quote",
      sub: "Takes under a minute",
      href: "#hero",
      Icon: Send,
      accent: "bg-brand",
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {open && visible && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Contact options"
            className="w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl bg-card shadow-lift border border-fg/10 overflow-hidden"
          >
            <div className="px-4 py-3 bg-ink text-white">
              <p className="font-semibold text-sm">How can we help?</p>
              <p className="text-xs text-white/60">
                {hours.alwaysOpen
                  ? "We answer 24/7"
                  : `Emergency response in ${hours.emergencyResponse}`}
              </p>
            </div>
            <ul className="divide-y divide-ink/[0.06]">
              {actions.map(({ key, label, sub, href, Icon, accent }) => (
                <li key={key}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-fg/5 transition-colors"
                  >
                    <span
                      className={`w-9 h-9 rounded-full ${accent} text-white flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-fg">
                        {label}
                      </span>
                      <span className="block text-xs text-fg/55 truncate">
                        {sub}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close contact options" : "Open contact options"}
            className="w-14 h-14 rounded-full bg-brand text-brand-foreground shadow-lift flex items-center justify-center"
          >
            {open ? (
              <X className="w-6 h-6" />
            ) : (
              <MessageCircle className="w-6 h-6" />
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

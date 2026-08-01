"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { businessConfig, addressOneLine } from "@/config/business";
import { navGroups } from "@/config/navigation";

const { identity, contact, hours, social } = businessConfig;

/* Two link columns built from the shared nav config, so a new page appears in
   the footer automatically. Internal links from every page also help search
   engines find and rank the deeper routes. */
const footerColumns = [
  { heading: "Explore", links: [...navGroups[0].links, ...navGroups[1].links] },
  { heading: "More", links: [...navGroups[2].links, ...navGroups[3].links] },
];

const socialLinks = [
  { key: "facebook", href: social.facebook, Icon: Facebook, label: "Facebook" },
  { key: "instagram", href: social.instagram, Icon: Instagram, label: "Instagram" },
  { key: "twitter", href: social.twitter, Icon: Twitter, label: "X (Twitter)" },
  { key: "linkedin", href: social.linkedin, Icon: Linkedin, label: "LinkedIn" },
].filter((s): s is typeof s & { href: string } => Boolean(s.href));

/* The map embed lives on /locations only — one map, on the page about
   location. Embedding it in the footer put a third-party iframe on every
   route for no benefit. */

export function Footer() {
  return (
    <footer className="bg-transparent border-t border-fg/10 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              {identity.shortName}
              <span className="text-brand">.</span>
            </span>
            <p className="text-white/60 text-sm mt-3 mb-6 max-w-xs">
              {identity.tagline}
            </p>

            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map(({ key, href, Icon, label }) => (
                  <a
                    key={key}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-fg/5 flex items-center justify-center text-white/40 hover:bg-brand/20 hover:text-brand transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Site links — generated from the nav config */}
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white font-semibold mb-4">{col.heading}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-brand transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                <address className="not-italic">{addressOneLine}</address>
              </li>
              <li>
                <a
                  href={contact.phone.href}
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-brand transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand flex-shrink-0" />
                  {contact.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-brand transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-brand flex-shrink-0" />
                  {contact.email}
                </a>
              </li>

              <li className="flex items-start gap-2 text-sm text-white/50">
                <Clock className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {hours.alwaysOpen ? (
                    <span>Open 24 hours, 7 days a week</span>
                  ) : (
                    hours.schedule.map((slot) => (
                      <div key={slot.label}>
                        <span className="text-white/40">{slot.label}:</span>{" "}
                        {slot.open && slot.close
                          ? `${slot.open}–${slot.close}`
                          : "Closed"}
                      </div>
                    ))
                  )}
                </div>
              </li>

              {hours.emergencyAvailable && (
                <li className="pt-1">
                  <a
                    href={contact.phone.href}
                    className="inline-flex items-center gap-2 bg-emergency text-white px-4 py-2 rounded-full text-sm font-semibold animate-emergency-pulse hover:brightness-110 transition"
                  >
                    <Phone className="w-4 h-4" /> Emergency line
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-fg/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40 text-center md:text-left">
            © {new Date().getFullYear()} {identity.legalName}. All rights
            reserved.
          </p>
          <div className="flex gap-4 text-sm text-white/40">
            <Link href="/privacy" className="hover:text-brand transition-colors">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-brand transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

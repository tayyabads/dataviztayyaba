import Link from "next/link";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { Mail, MapPin } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/config/site";
import { gmailComposeUrl } from "@/lib/gmail";

const CONTACT_EMAIL = "ktayyaba0909@gmail.com";
const LOCATION = "Lahore, Pakistan";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-navy-950">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-3">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-signal text-sm font-bold text-white">
              {siteConfig.name.charAt(0)}
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
            {siteConfig.role}
          </p>
          <div className="mt-6 flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="text-ink-400 transition-colors hover:text-ink-100"
              >
                {link.label === "LinkedIn" && (
                  <FaLinkedin className="h-5 w-5" />
                )}
                {link.label === "GitHub" && <FaGithub className="h-5 w-5" />}
                {link.label === "Upwork" && (
                  <span className="text-xs font-semibold">Upwork</span>
                )}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-100">Quick Links</h4>
          <ul className="mt-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ink-400 transition-colors hover:text-ink-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink-100">Get in Touch</h4>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-400">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-signal-soft" aria-hidden />
              <a
                href={gmailComposeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink-100"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-signal-soft" aria-hidden />
              {LOCATION}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

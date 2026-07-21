"use client";

import * as React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig, socialLinks } from "@/config/site";
import { gmailComposeUrl } from "@/lib/gmail";

const CONTACT_EMAIL = "ktayyaba0909@gmail.com";

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "sent">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");

    const url = gmailComposeUrl({
      subject: `Project inquiry from ${name}`,
      body: `${message}\n\n—\n${name}\n${email}`,
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("sent");
  }

  return (
    <section
      id="contact"
      className="border-t border-border/80 bg-navy-950 py-24 sm:py-32"
    >
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:gap-12">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            Get in touch
          </p>
          <h2 className="mt-3 text-display-md text-ink-100">
            Have a dashboard, dataset, or idea worth exploring?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-300">
            I take on a limited number of freelance and consulting projects at a
            time. Reach out directly, or use the form.
          </p>

          <a
            href={gmailComposeUrl({})}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 text-xl font-medium text-ink-100 transition-colors hover:text-signal-soft"
          >
            <Mail className="h-5 w-5 text-signal-soft" aria-hidden />
            {CONTACT_EMAIL}
            <ArrowUpRight
              className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>

          <div className="mt-10 flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-400 transition-colors hover:text-ink-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="rounded-xl2 border border-ink-400/10 bg-navy-800 p-8 shadow-elevated"
            aria-label={`Contact ${siteConfig.name}`}
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required autoComplete="name" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" required rows={5} />
              </div>

              <Button type="submit" size="lg" className="mt-2">
                {status === "sent" ? "Opening Gmail…" : "Send message"}
              </Button>
              <p
                className="text-xs text-ink-400"
                role="status"
                aria-live="polite"
              >
                {status === "sent"
                  ? "A Gmail compose tab should have opened with this message pre-filled."
                  : "This opens Gmail in a new tab with the message pre-filled — nothing is sent from this page directly."}
              </p>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

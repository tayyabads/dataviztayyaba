import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { gmailComposeUrl } from "@/lib/gmail";

const CONTACT_EMAIL = "ktayyaba0909@gmail.com";
const LOCATION = "Lahore, Pakistan";

export function Testimonial() {
  return (
    <section className="border-t border-border/80 bg-navy-950 py-24 sm:py-32">
      <div className="container-page grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <FadeIn>
          <div className="flex h-full flex-col justify-center rounded-xl2 border border-ink-400/10 bg-navy-800/60 p-10">
            <span
              className="font-serif text-5xl leading-none text-signal-soft"
              aria-hidden
            >
              &ldquo;
            </span>
            <p className="mt-4 text-xl leading-relaxed text-ink-100">
              The goal is to turn data into information, and information into
              insight.
            </p>
            <p className="mt-6 text-sm text-ink-400">— Carly Fiorina</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex h-full flex-col justify-between rounded-xl2 border border-ink-400/10 bg-navy-800/60 p-10">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-ink-100">
                Let&apos;s connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">
                Open to new opportunities and exciting collaborations.
              </p>

              <div className="mt-6 flex flex-col gap-3 text-sm text-ink-300">
                <a
                  href={gmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-signal-soft"
                >
                  <Mail className="h-4 w-4 text-signal-soft" aria-hidden />
                  {CONTACT_EMAIL}
                </a>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-signal-soft" aria-hidden />
                  {LOCATION}
                </span>
              </div>
            </div>

            <Button asChild size="lg" className="mt-8 w-fit">
              <Link href="/#contact">Let&apos;s Talk</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

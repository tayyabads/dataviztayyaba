import Image from "next/image";
import Link from "next/link";
import { ExternalLink, FileText } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { certifications } from "@/content/certifications";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-t border-border/80 bg-navy-950 py-24 sm:py-32"
    >
      <div className="container-page">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            Certifications
          </p>
          <h2 className="mt-3 max-w-2xl text-display-md text-ink-100">
            Continuous learning, applied on the job.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.slug} delay={i * 0.05}>
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="group block w-full overflow-hidden rounded-xl2 border border-ink-400/10 bg-navy-800/60 text-left transition-all duration-300 hover:-translate-y-1 hover:border-signal/30"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                      <Image
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-sm font-semibold leading-snug text-ink-100">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink-400">
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent>
                  <DialogTitle>{cert.title}</DialogTitle>
                  <DialogDescription>
                    {cert.issuer} · {cert.date}
                  </DialogDescription>
                  <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-xl border border-ink-400/10">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      fill
                      className="bg-white object-contain"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <Link
                      href={cert.fileHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-100 transition-colors hover:text-signal-soft"
                    >
                      <FileText className="h-4 w-4" aria-hidden />
                      View full certificate
                    </Link>
                    {cert.verifyHref && (
                      <Link
                        href={cert.verifyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-100 transition-colors hover:text-signal-soft"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden />
                        Verify
                      </Link>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

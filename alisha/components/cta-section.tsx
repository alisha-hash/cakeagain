import Link from "next/link"

import { Reveal } from "@/components/reveal"
import { SITE, whatsappLink } from "@/lib/site"

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-cream-100 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-copper-500 px-6 py-14 text-center text-white sm:px-8 md:px-16 md:py-20">
            {/* quiet caramel arcs for texture */}
            <svg
              viewBox="0 0 600 300"
              className="pointer-events-none absolute -top-24 -right-24 w-[480px] text-white/10"
              aria-hidden
            >
              <circle
                cx="300"
                cy="150"
                r="140"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="300"
                cy="150"
                r="100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="300"
                cy="150"
                r="60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>

            <h2
              id="cta-heading"
              className="relative mx-auto max-w-2xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.015em] sm:text-5xl"
              style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
            >
              Planning a birthday, wedding or{" "}
              <em className="font-normal italic">office treat?</em>
            </h2>
            <p className="relative mx-auto mt-5 max-w-md text-base leading-relaxed text-white/85">
              Tell us the date, the number of guests and the flavours you love.
              We will help you choose, or design something just for you.
            </p>
            <div className="relative mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/order"
                className="rounded-full bg-cream-50 px-7 py-3.5 text-sm font-semibold text-copper-600 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Order a cake
              </Link>
              <a
                href={whatsappLink(
                  `Hello ${SITE.name}, I would like a custom cake.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

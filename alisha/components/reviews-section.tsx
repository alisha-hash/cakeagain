import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Tilt } from "@/components/tilt"
import { REVIEWS } from "@/lib/reviews"
import { SITE } from "@/lib/site"

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-6 bg-cream-200/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <SectionHeading
          id="reviews-heading"
          eyebrow="Reviews"
          align="center"
          intro={
            <>
              What our customers say. Share yours with us on Instagram{" "}
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cocoa-900 underline decoration-cocoa-900/25 underline-offset-4 hover:decoration-cocoa-900"
              >
                {SITE.instagramHandle}
              </a>
              .
            </>
          }
        >
          Kind <em className="font-normal text-copper-500 italic">words</em>
        </SectionHeading>

        <ul
          aria-label="Customer reviews"
          className="-mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {REVIEWS.map((review, i) => (
            <li
              key={i}
              className="w-[82%] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <Reveal delay={i * 120}>
                <Tilt className="h-full rounded-2xl" max={6}>
                  <figure className="flex h-full flex-col rounded-2xl border border-cocoa-900/8 bg-cream-50 p-7 [transform-style:preserve-3d]">
                    {review.sample && (
                      <span className="mb-4 self-start rounded-full bg-cream-200 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-cocoa-500 uppercase">
                        Sample review
                      </span>
                    )}
                    <svg
                      viewBox="0 0 32 24"
                      className="h-6 w-8 [transform:translateZ(20px)] text-copper-500/70"
                      aria-hidden
                    >
                      <path
                        fill="currentColor"
                        d="M0 24V14C0 6 4 1.5 12 0l1.5 3.5C9 5 7 8 7 11h6v13H0Zm19 0V14c0-8 4-12.5 12-14l1.5 3.5C28 5 26 8 26 11h6v13H19Z"
                      />
                    </svg>
                    <blockquote className="mt-5 flex-1 [transform:translateZ(16px)] font-display text-lg leading-snug text-cocoa-900">
                      {review.quote}
                    </blockquote>
                    <figcaption className="mt-6 [transform:translateZ(24px)] border-t border-cocoa-900/8 pt-4">
                      <p className="text-sm font-semibold text-cocoa-900">
                        {review.name}
                      </p>
                      <p className="text-xs text-cocoa-500">{review.detail}</p>
                    </figcaption>
                  </figure>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-center text-xs text-cocoa-500 md:hidden">
          Swipe to see more
        </p>
      </div>
    </section>
  )
}

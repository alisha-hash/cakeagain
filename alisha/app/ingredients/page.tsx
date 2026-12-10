import type { Metadata } from "next"
import Image from "next/image"

import { CtaSection } from "@/components/cta-section"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { Tilt } from "@/components/tilt"
import { INGREDIENTS } from "@/lib/ingredients"

export const metadata: Metadata = {
  title: "Our ingredients",
  description:
    "Nigerian cocoa, dates, tiger nut, fresh fruit and wholegrain flours: what goes into our cakes and why.",
}

const LEFT_OUT = [
  "Refined white sugar",
  "Margarine and hydrogenated fats",
  "Artificial colours and flavourings",
  "Preservatives",
]

export default function IngredientsPage() {
  return (
    <>
      <PageHeader
        crumb="Ingredients"
        eyebrow="What goes into them"
        title={
          <>
            Honest ingredients,{" "}
            <em className="font-normal text-copper-500 italic">
              many from home
            </em>
          </>
        }
        intro="A lighter cake starts with better ingredients, not with less flavour. Here is everything we bake with, and why."
      />

      <main className="bg-cream-100">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:py-24 lg:grid-cols-[1fr_360px] lg:px-10">
          <ol className="grid gap-12">
            {INGREDIENTS.map((item, i) => (
              <li key={item.name}>
                <Reveal className="grid gap-4 border-t border-cocoa-900/10 pt-8 sm:grid-cols-[80px_1fr]">
                  <span className="font-display text-4xl font-semibold text-copper-500 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-cocoa-900">
                      {item.name}
                    </h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-cocoa-700">
                      {item.long}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <aside className="grid content-start gap-8 lg:sticky lg:top-8 lg:self-start">
            <Tilt className="rounded-full" max={10}>
              <div className="relative aspect-square">
                <Image
                  src="/images/cakes/raspberry-cheesecake.jpg"
                  alt="Raspberry cheesecake"
                  fill
                  sizes="360px"
                  className="rounded-full border-[6px] border-cream-50 object-cover shadow-[0_30px_60px_-30px_rgba(74,40,20,0.6)]"
                />
              </div>
            </Tilt>

            <div className="rounded-3xl bg-cocoa-900 p-8 text-cream-100">
              <h2 className="font-display text-2xl font-semibold">
                What we leave out
              </h2>
              <ul className="mt-5 grid gap-3 text-sm">
                {LEFT_OUT.map((thing) => (
                  <li key={thing} className="flex items-center gap-3">
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4 shrink-0 text-gold-300"
                      aria-hidden
                    >
                      <path
                        d="M4 4l8 8M12 4l-8 8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    {thing}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <CtaSection />
      </main>
    </>
  )
}

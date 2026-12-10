import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Tilt } from "@/components/tilt"
import { INGREDIENTS, type Ingredient } from "@/lib/ingredients"

function Item({ item, index }: { item: Ingredient; index: number }) {
  return (
    <li className="flex gap-4 lg:max-w-xs">
      <span className="w-7 shrink-0 font-display text-lg font-semibold text-copper-500 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="font-semibold text-cocoa-900">{item.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-cocoa-700">
          {item.short}
        </p>
      </div>
    </li>
  )
}

export function IngredientsSection() {
  const left = INGREDIENTS.slice(0, 4)
  const right = INGREDIENTS.slice(4)

  return (
    <section
      id="ingredients"
      aria-labelledby="ingredients-heading"
      className="relative scroll-mt-6 bg-cream-200/60 py-24 md:py-32"
    >
      {/* soft wave from the section above */}
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-10 w-full -translate-y-full fill-cream-200/60 md:h-14"
        aria-hidden
      >
        <path d="M0 60V34C180 6 380 0 620 18s520 40 820-6v48Z" />
      </svg>

      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <SectionHeading
          id="ingredients-heading"
          eyebrow="What goes into them"
          align="center"
          intro="We bake with whole, honest ingredients, many of them grown here in Nigeria. Here is what makes our cakes lighter without losing any of the pleasure."
        >
          The secret is in the{" "}
          <em className="font-normal text-copper-500 italic">ingredients</em>
        </SectionHeading>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="order-2 lg:order-1">
            <Reveal>
              <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                {left.map((item, i) => (
                  <Item key={item.name} item={item} index={i} />
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="order-1 mx-auto w-full max-w-[320px] lg:order-2 lg:w-[340px] lg:max-w-none">
            <Tilt className="rounded-full" max={10}>
              <div className="relative aspect-square">
                <div className="absolute -inset-4 rounded-full border border-dashed border-copper-500/35" />
                <Image
                  src="/images/cakes/strawberry-cheesecake.jpg"
                  alt="Strawberry cheesecake seen from above"
                  fill
                  sizes="340px"
                  className="rounded-full border-[6px] border-cream-50 object-cover shadow-[0_30px_60px_-30px_rgba(74,40,20,0.6)]"
                />
              </div>
            </Tilt>
          </div>

          <div className="order-3">
            <Reveal delay={150}>
              <ol
                start={5}
                className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1"
              >
                {right.map((item, i) => (
                  <Item key={item.name} item={item} index={i + 4} />
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="font-display text-xl text-cocoa-900">
            Want to know more?
          </p>
          <p className="mt-2 text-sm text-cocoa-700">
            See where each ingredient comes from and why we use it.
          </p>
          <Link
            href="/ingredients"
            className="mt-6 inline-flex rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-500"
          >
            Read about our ingredients
          </Link>
        </div>
      </div>
    </section>
  )
}

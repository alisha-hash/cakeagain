import type { Metadata } from "next"

import { CakeCard } from "@/components/cake-card"
import { CtaSection } from "@/components/cta-section"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { CAKE_CATEGORIES } from "@/lib/cakes"
import { availablePhotos } from "@/lib/photos"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Menu",
  description: `Cheesecakes, celebration cakes, bento cakes and mousse cakes, baked to order in ${SITE.city}.`,
}

export default function MenuPage() {
  const photos = availablePhotos()

  return (
    <>
      <PageHeader
        crumb="Menu"
        eyebrow="Our menu"
        title={
          <>
            Every cake,{" "}
            <em className="font-normal text-copper-500 italic">
              baked to order
            </em>
          </>
        }
        intro={`Every cake is made fresh for your date. Please order at least ${SITE.orderNoticeHours} hours ahead.`}
      />

      <main>
        {/* category jump links */}
        <nav
          aria-label="Menu categories"
          className="sticky top-0 z-20 border-b border-cocoa-900/8 bg-cream-100/90 backdrop-blur"
        >
          <ul className="mx-auto flex max-w-6xl [scrollbar-width:none] gap-2 overflow-x-auto [mask-image:linear-gradient(90deg,#000_85%,transparent)] px-5 py-3 sm:[mask-image:none] lg:px-10">
            {CAKE_CATEGORIES.map((cat) => (
              <li key={cat.id} className="shrink-0">
                <a
                  href={`#${cat.id}`}
                  className="block rounded-full px-4 py-2 text-sm font-semibold text-cocoa-700 transition-colors hover:bg-cream-200 hover:text-cocoa-900"
                >
                  {cat.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="bg-cream-100">
          {CAKE_CATEGORIES.map((cat) => (
            <section
              key={cat.id}
              id={cat.id}
              aria-labelledby={`${cat.id}-heading`}
              className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:py-20 lg:px-10"
            >
              <h2
                id={`${cat.id}-heading`}
                className="font-display text-3xl font-semibold text-cocoa-900"
              >
                {cat.label}
              </h2>
              <ul className="mt-8 grid gap-6 min-[540px]:grid-cols-2 lg:grid-cols-3">
                {cat.cakes.map((cake, i) => (
                  <li key={cake.slug}>
                    <Reveal delay={i * 100}>
                      <CakeCard
                        cake={cake}
                        hasPhoto={photos.includes(cake.image)}
                      />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <CtaSection />
      </main>
    </>
  )
}

import { CakeTabs } from "@/components/cake-tabs"
import { SectionHeading } from "@/components/section-heading"
import { CAKE_CATEGORIES } from "@/lib/cakes"
import { availablePhotos } from "@/lib/photos"

export function CakeShowcase() {
  return (
    <section
      id="cakes"
      aria-labelledby="cakes-heading"
      className="scroll-mt-6 bg-cream-100 pt-10 pb-24 md:pt-16 md:pb-32"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <SectionHeading id="cakes-heading" eyebrow="Our menu" align="center">
          Just look at{" "}
          <em className="font-normal text-copper-500 italic">these</em> cakes
        </SectionHeading>

        <CakeTabs categories={CAKE_CATEGORIES} photos={availablePhotos()} />
      </div>
    </section>
  )
}

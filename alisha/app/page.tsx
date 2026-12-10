import { BenefitsStrip } from "@/components/benefits-strip"
import { CakeShowcase } from "@/components/cake-showcase"
import { CtaSection } from "@/components/cta-section"
import { DeliverySection } from "@/components/delivery-section"
import { Hero } from "@/components/hero"
import { IngredientsSection } from "@/components/ingredients-section"
import { ReviewsSection } from "@/components/reviews-section"

export default function Page() {
  return (
    <main>
      <Hero />
      <BenefitsStrip />
      <CakeShowcase />
      <IngredientsSection />
      <DeliverySection />
      <ReviewsSection />
      <CtaSection />
    </main>
  )
}

import Link from "next/link"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Tilt } from "@/components/tilt"
import { DELIVERY_ZONES, SITE, formatNaira, whatsappLink } from "@/lib/site"

const STEPS = [
  {
    title: "Choose your cake",
    text: "Pick one from the menu, or tell us what you have in mind for a custom design.",
  },
  {
    title: "Send your order",
    text: `Order at least ${SITE.orderNoticeHours} hours ahead. We confirm on WhatsApp and send bank details for payment.`,
  },
  {
    title: "Delivery or pickup",
    text: `We deliver across ${SITE.city} in a chilled box, or you can collect from our kitchen in ${SITE.address.split(",")[0]}.`,
  },
]

export function DeliverySection() {
  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="scroll-mt-6 bg-cream-100 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-16 px-5 lg:grid-cols-[1.15fr_1fr] lg:px-10">
        <div>
          <SectionHeading
            id="delivery-heading"
            eyebrow="Ordering & delivery"
            intro={`Every cake is baked to order, so it reaches you fresh. Here is how it works.`}
          >
            From our oven to{" "}
            <em className="font-normal text-copper-500 italic">your table</em>
          </SectionHeading>

          <ol className="mt-12 grid gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 120} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-copper-500/40 font-display text-lg font-semibold text-copper-500">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-semibold text-cocoa-900">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-cocoa-700">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/order"
              className="rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-500"
            >
              Start your order
            </Link>
            <a
              href={whatsappLink(
                `Hello ${SITE.name}, I have a question about an order.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-cocoa-800 underline decoration-cocoa-800/25 underline-offset-4 hover:decoration-cocoa-800"
            >
              Ask a question on WhatsApp
            </a>
          </div>
        </div>

        <Reveal delay={150}>
          <Tilt className="rounded-3xl" max={5}>
            <div className="rounded-3xl bg-cocoa-900 p-8 text-cream-100 shadow-[0_30px_60px_-30px_rgba(74,40,20,0.7)] [transform-style:preserve-3d] md:p-10">
              <div className="[transform:translateZ(30px)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
                  Delivery fees
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold">
                  Across {SITE.city}
                </h3>
              </div>
              <dl className="mt-8 [transform:translateZ(20px)] divide-y divide-cream-100/12">
                {DELIVERY_ZONES.map((zone) => (
                  <div
                    key={zone.area}
                    className="flex items-baseline justify-between gap-6 py-3.5"
                  >
                    <dt className="text-sm text-cream-100/85">{zone.area}</dt>
                    <dd className="font-display text-lg font-semibold whitespace-nowrap">
                      {formatNaira(zone.fee)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 [transform:translateZ(10px)] text-xs leading-relaxed text-cream-100/60">
                Pickup from our kitchen is free. Outside these areas, message us
                and we will quote a fee.
              </p>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}

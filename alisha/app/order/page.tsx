import type { Metadata } from "next"

import { OrderForm } from "@/components/order-form"
import { PageHeader } from "@/components/page-header"
import { findCake } from "@/lib/cakes"
import { availablePhotos } from "@/lib/photos"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Order a cake",
  description: `Order a healthier cake for delivery across ${SITE.city} or pickup from our kitchen.`,
}

/** Earliest date we can bake for, as YYYY-MM-DD in Lagos time. */
function earliestDate() {
  const date = new Date(Date.now() + SITE.orderNoticeHours * 3600 * 1000)
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
}

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { cake } = await searchParams
  const selected = findCake(typeof cake === "string" ? cake : undefined)

  return (
    <>
      <PageHeader
        crumb="Order"
        eyebrow="Order a cake"
        title={
          <>
            Let&apos;s bake{" "}
            <em className="font-normal text-copper-500 italic">your cake</em>
          </>
        }
        intro={`Fill in the details and we will confirm your order on WhatsApp. Orders need at least ${SITE.orderNoticeHours} hours' notice.`}
      />
      <main className="bg-cream-100">
        <OrderForm
          initialCake={selected?.slug ?? ""}
          minDate={earliestDate()}
          photos={availablePhotos()}
        />
      </main>
    </>
  )
}

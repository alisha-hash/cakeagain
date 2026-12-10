"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { PhotoPending } from "@/components/cake-card"
import { Field, inputClass } from "@/components/form-field"
import { Tilt } from "@/components/tilt"
import { CAKE_CATEGORIES, findCake } from "@/lib/cakes"
import { DELIVERY_ZONES, SITE, formatNaira, whatsappLink } from "@/lib/site"

const CUSTOM = "custom"

function formatDate(iso: string) {
  if (!iso) return ""
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function OrderForm({
  initialCake,
  minDate,
  photos,
}: {
  initialCake: string
  minDate: string
  photos: string[]
}) {
  const [cakeSlug, setCakeSlug] = useState(initialCake)
  const [quantity, setQuantity] = useState(1)
  const [method, setMethod] = useState<"delivery" | "pickup">("delivery")
  const [zone, setZone] = useState(DELIVERY_ZONES[0].area)
  const [sentLink, setSentLink] = useState<string | null>(null)

  const cake = findCake(cakeSlug)
  const fee =
    method === "delivery"
      ? (DELIVERY_ZONES.find((z) => z.area === zone)?.fee ?? 0)
      : 0
  const subtotal = cake ? cake.price * quantity : 0

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()

    const design = get("design")
    const message = get("message")
    const notes = get("notes")
    const lines: (string | null)[] = [
      `Hello ${SITE.name}, I would like to place an order.`,
      "",
      cake
        ? `Cake: ${cake.name} (${cake.weight}) × ${quantity}: ${formatNaira(subtotal)}`
        : `Cake: Custom design × ${quantity}`,
      design ? `Design / details: ${design}` : null,
      message ? `Message on the cake: "${message}"` : null,
      `Date needed: ${formatDate(get("date"))}`,
      method === "delivery"
        ? `Delivery to: ${get("address")} (${zone}, fee ${formatNaira(fee)})`
        : `Pickup from your kitchen (${SITE.address})`,
      notes ? `Allergies / notes: ${notes}` : null,
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      ...(cake ? ["", `Estimated total: ${formatNaira(subtotal + fee)}`] : []),
    ]

    const link = whatsappLink(
      lines.filter((line): line is string => line !== null).join("\n")
    )
    setSentLink(link)
    window.open(link, "_blank", "noopener,noreferrer")
  }

  if (sentLink) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center lg:px-10">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-copper-500 text-white">
          <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
            <path
              d="M5 12.5 10 17l9-10"
              stroke="currentColor"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold text-cocoa-900">
          Almost done: press send in WhatsApp
        </h2>
        <p className="mt-4 text-cocoa-700">
          We have opened WhatsApp with your order written out. Send the message
          and we will reply to confirm the details and payment.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white hover:bg-copper-600"
          >
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => setSentLink(null)}
            className="text-sm font-semibold text-cocoa-800 underline decoration-cocoa-800/25 underline-offset-4 hover:decoration-cocoa-800"
          >
            Edit my order
          </button>
        </div>
        <p className="mt-10 text-sm text-cocoa-500">
          No WhatsApp? Call us on{" "}
          <a href={SITE.phoneHref} className="font-semibold text-cocoa-900">
            {SITE.phoneDisplay}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto grid max-w-6xl gap-12 px-5 pt-14 pb-32 md:pt-20 lg:grid-cols-[1.4fr_1fr] lg:px-10 lg:pb-20"
    >
      <div className="grid gap-10">
        {/* 1. cake */}
        <fieldset className="grid gap-6">
          <legend className="mb-6 font-display text-2xl font-semibold text-cocoa-900">
            1. Your cake
          </legend>
          <Field label="Cake" htmlFor="cake">
            <select
              id="cake"
              name="cake"
              required
              value={cakeSlug}
              onChange={(e) => setCakeSlug(e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Choose a cake
              </option>
              {CAKE_CATEGORIES.map((cat) => (
                <optgroup key={cat.id} label={cat.label}>
                  {cat.cakes.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}, {formatNaira(c.price)}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value={CUSTOM}>Custom design (describe below)</option>
            </select>
          </Field>

          <div className="grid gap-6 sm:grid-cols-[140px_1fr]">
            <Field label="Quantity" htmlFor="quantity">
              <input
                id="quantity"
                name="quantity"
                type="number"
                min={1}
                max={20}
                required
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value) || 1))
                }
                className={inputClass}
              />
            </Field>
            <Field
              label="Message on the cake"
              htmlFor="message"
              optional
              hint="Up to 40 characters."
            >
              <input
                id="message"
                name="message"
                maxLength={40}
                placeholder="Happy birthday, Tolu!"
                className={inputClass}
              />
            </Field>
          </div>

          <Field
            label={
              cakeSlug === CUSTOM ? "Describe your design" : "Design details"
            }
            htmlFor="design"
            optional={cakeSlug !== CUSTOM}
            hint="Colours, theme, number of tiers, or a link to a picture you like."
          >
            <textarea
              id="design"
              name="design"
              rows={3}
              required={cakeSlug === CUSTOM}
              className={inputClass}
            />
          </Field>
        </fieldset>

        {/* 2. when and where */}
        <fieldset className="grid gap-6">
          <legend className="mb-6 font-display text-2xl font-semibold text-cocoa-900">
            2. When and where
          </legend>
          <Field
            label="Date needed"
            htmlFor="date"
            hint={`The earliest date we can bake for is ${formatDate(minDate)}.`}
          >
            <input
              id="date"
              name="date"
              type="date"
              min={minDate}
              required
              className={inputClass}
            />
          </Field>

          <div role="radiogroup" aria-label="Delivery or pickup">
            <p className="mb-2 text-sm font-semibold text-cocoa-900">
              Delivery or pickup
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["delivery", "Delivery", `Across ${SITE.city}`],
                  ["pickup", "Pickup", `Free, from ${SITE.address}`],
                ] as const
              ).map(([value, label, sub]) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
                    method === value
                      ? "border-copper-500 bg-copper-500/5"
                      : "border-cocoa-900/15 bg-cream-50 hover:border-cocoa-900/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="method"
                    value={value}
                    checked={method === value}
                    onChange={() => setMethod(value)}
                    className="mt-1 accent-copper-500"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-cocoa-900">
                      {label}
                    </span>
                    <span className="block text-xs text-cocoa-500">{sub}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {method === "delivery" && (
            <>
              <Field label="Delivery area" htmlFor="zone">
                <select
                  id="zone"
                  name="zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className={inputClass}
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.area} value={z.area}>
                      {z.area}: {formatNaira(z.fee)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Delivery address" htmlFor="address">
                <textarea
                  id="address"
                  name="address"
                  rows={2}
                  required
                  placeholder="House number, street, estate, landmark"
                  className={inputClass}
                />
              </Field>
            </>
          )}
        </fieldset>

        {/* 3. you */}
        <fieldset className="grid gap-6">
          <legend className="mb-6 font-display text-2xl font-semibold text-cocoa-900">
            3. Your details
          </legend>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name" htmlFor="name">
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className={inputClass}
              />
            </Field>
            <Field label="Phone number" htmlFor="phone">
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="0803 000 0000"
                pattern="[+0-9 ()\-]{10,}"
                title="Enter a Nigerian phone number, e.g. 0803 000 0000"
                className={inputClass}
              />
            </Field>
          </div>
          <Field label="Allergies or notes" htmlFor="notes" optional>
            <textarea id="notes" name="notes" rows={2} className={inputClass} />
          </Field>
        </fieldset>
      </div>

      {/* summary */}
      <aside className="lg:sticky lg:top-8 lg:self-start">
        <Tilt className="rounded-3xl" max={4}>
          <div className="overflow-hidden rounded-3xl border border-cocoa-900/8 bg-cream-50 shadow-[0_30px_60px_-36px_rgba(74,40,20,0.55)]">
            <div className="relative aspect-[16/7] bg-cream-200 sm:aspect-[16/10]">
              {cake && photos.includes(cake.image) ? (
                <Image
                  src={cake.image}
                  alt={cake.name}
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: cake.focus }}
                />
              ) : (
                <PhotoPending />
              )}
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-copper-500 uppercase">
                Your order
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-cocoa-900">
                {cake
                  ? cake.name
                  : cakeSlug === CUSTOM
                    ? "Custom design"
                    : "Choose a cake"}
              </h2>
              {cake && (
                <p className="mt-1 text-xs text-cocoa-500">
                  {cake.weight} · {cake.servings}
                </p>
              )}

              <dl className="mt-6 grid gap-3 border-t border-cocoa-900/8 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-cocoa-700">
                    Cake{quantity > 1 ? ` × ${quantity}` : ""}
                  </dt>
                  <dd className="font-semibold text-cocoa-900">
                    {cake ? formatNaira(subtotal) : "Quoted on WhatsApp"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-cocoa-700">
                    {method === "delivery" ? "Delivery" : "Pickup"}
                  </dt>
                  <dd className="font-semibold text-cocoa-900">
                    {fee ? formatNaira(fee) : "Free"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-cocoa-900/8 pt-4">
                  <dt className="font-semibold text-cocoa-900">
                    Estimated total
                  </dt>
                  <dd className="font-display text-2xl font-semibold text-cocoa-900">
                    {cake ? formatNaira(subtotal + fee) : "–"}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-copper-500 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-500"
              >
                Send order on WhatsApp
              </button>
              <p className="mt-4 text-center text-xs leading-relaxed text-cocoa-500">
                Nothing is charged now. We confirm availability first, then send
                payment details.{" "}
                <Link href="/contact" className="underline underline-offset-2">
                  Questions?
                </Link>
              </p>
            </div>
          </div>
        </Tilt>
      </aside>

      {/* phones: total and send button always in reach */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cocoa-900/10 bg-cream-50/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(74,40,20,0.4)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-cocoa-500">Estimated total</p>
            <p className="truncate font-display text-xl font-semibold text-cocoa-900">
              {cake ? formatNaira(subtotal + fee) : "Choose a cake"}
            </p>
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-full bg-copper-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper-600"
          >
            Send on WhatsApp
          </button>
        </div>
      </div>
    </form>
  )
}

import type { Metadata } from "next"

import { CallbackForm } from "@/components/callback-form"
import { PageHeader } from "@/components/page-header"
import { SITE, whatsappLink } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or visit ${SITE.name} in ${SITE.address}.`,
}

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.name}, ${SITE.address}`
)}`

export default function ContactPage() {
  const channels = [
    { label: "Call us", value: SITE.phoneDisplay, href: SITE.phoneHref },
    {
      label: "WhatsApp",
      value: "Chat with us",
      href: whatsappLink(`Hello ${SITE.name}!`),
      external: true,
    },
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    {
      label: "Instagram",
      value: SITE.instagramHandle,
      href: SITE.instagram,
      external: true,
    },
  ]

  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Contact"
        title={
          <>
            We&apos;d love to{" "}
            <em className="font-normal text-copper-500 italic">
              hear from you
            </em>
          </>
        }
        intro="Questions about a flavour, a big order or a delivery? Reach us however suits you, or leave your number and we will call you back."
      />

      <main className="bg-cream-100">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div className="grid content-start gap-10">
            <ul className="grid gap-4 sm:grid-cols-2">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block h-full rounded-2xl border border-cocoa-900/8 bg-cream-50 p-5 transition-colors hover:border-copper-500/50"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] text-copper-500 uppercase">
                      {c.label}
                    </span>
                    <span className="mt-2 block font-semibold break-words text-cocoa-900">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-cocoa-900">
                  Our kitchen
                </h2>
                <p className="mt-3 text-sm text-cocoa-700">{SITE.address}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-cocoa-900 underline decoration-cocoa-900/25 underline-offset-4 hover:decoration-cocoa-900"
                >
                  Open in Google Maps
                </a>
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-cocoa-900">
                  Opening hours
                </h2>
                <dl className="mt-3 grid gap-1.5 text-sm">
                  {SITE.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt className="text-cocoa-700">{h.days}</dt>
                      <dd className="font-semibold text-cocoa-900">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <section
            id="callback"
            aria-labelledby="callback-heading"
            className="scroll-mt-8"
          >
            <h2
              id="callback-heading"
              className="mb-6 font-display text-3xl font-semibold text-cocoa-900"
            >
              Request a call
            </h2>
            <CallbackForm />
          </section>
        </div>
      </main>
    </>
  )
}

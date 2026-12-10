import Link from "next/link"

import { Logo } from "@/components/site-header"
import { NAV, SITE, whatsappLink } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-cocoa-900 text-cream-100">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-100/70">
            Healthier cakes, baked to order in {SITE.city} with natural
            ingredients and far less sugar.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            Explore
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream-100/80 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/order"
                className="text-cream-100/80 hover:text-white"
              >
                Order a cake
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            Opening hours
          </h2>
          <dl className="mt-4 grid gap-2.5 text-sm">
            {SITE.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-cream-100/60">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            Get in touch
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <a href={SITE.phoneHref} className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram {SITE.instagramHandle}
              </a>
            </li>
            <li className="text-cream-100/60">{SITE.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-cream-100/50 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Baked with care in {SITE.city}, Nigeria.</p>
        </div>
      </div>
    </footer>
  )
}

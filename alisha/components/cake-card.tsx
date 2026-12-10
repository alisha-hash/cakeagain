import Image from "next/image"
import Link from "next/link"

import { Tilt } from "@/components/tilt"
import { type Cake, formatPrice } from "@/lib/cakes"

export function CakeCard({
  cake,
  hasPhoto,
}: {
  cake: Cake
  hasPhoto: boolean
}) {
  return (
    <Tilt className="h-full rounded-2xl" max={7}>
      <article className="group flex h-full flex-col rounded-2xl border border-cocoa-900/8 bg-cream-50 shadow-[0_1px_2px_rgba(74,40,20,0.06)] transition-shadow duration-500 [transform-style:preserve-3d] hover:shadow-[0_30px_50px_-28px_rgba(74,40,20,0.55)]">
        <div className="relative aspect-[4/3] [transform:translateZ(14px)] overflow-hidden rounded-t-2xl bg-cream-200">
          {hasPhoto ? (
            <Image
              src={cake.image}
              alt={cake.name}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              style={{ objectPosition: cake.focus }}
            />
          ) : (
            <PhotoPending />
          )}
        </div>

        <div className="flex flex-1 flex-col p-6 [transform-style:preserve-3d]">
          <div className="[transform:translateZ(26px)]">
            <h3 className="font-display text-xl font-semibold text-cocoa-900">
              {cake.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-cocoa-500">
              {cake.weight} · {cake.servings}
            </p>
          </div>
          <p className="mt-3 [transform:translateZ(14px)] text-sm leading-relaxed text-cocoa-700">
            {cake.description}
          </p>

          <div className="mt-auto flex [transform:translateZ(40px)] items-center justify-between gap-4 pt-6">
            <p className="font-display text-2xl font-semibold text-cocoa-900">
              {formatPrice(cake.price)}
            </p>
            <Link
              href={`/order?cake=${cake.slug}`}
              aria-label={`Order ${cake.name}`}
              className="rounded-full bg-copper-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_16px_-8px_rgba(156,69,23,0.7)] transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-500"
            >
              Order
            </Link>
          </div>
        </div>
      </article>
    </Tilt>
  )
}

/** Shown until the real product photo is added to /public/images/cakes. */
export function PhotoPending() {
  return (
    <div className="absolute inset-0 grid place-items-center text-cocoa-500/70">
      <div className="flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 24 24"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <circle cx="12" cy="13" r="3.5" />
          <path d="M8.5 6 10 4h4l1.5 2" />
        </svg>
        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
          Photo coming soon
        </span>
      </div>
    </div>
  )
}

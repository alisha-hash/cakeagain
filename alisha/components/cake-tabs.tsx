"use client"

import Link from "next/link"
import { useRef, useState } from "react"

import { Reveal } from "@/components/reveal"
import { CakeCard } from "@/components/cake-card"
import type { CakeCategory } from "@/lib/cakes"

export function CakeTabs({
  categories,
  photos,
}: {
  categories: CakeCategory[]
  photos: string[]
}) {
  const [active, setActive] = useState(categories[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const last = categories.length - 1
    let next: number | null = null
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1
    if (e.key === "Home") next = 0
    if (e.key === "End") next = last
    if (next === null) return
    e.preventDefault()
    setActive(categories[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Cake categories"
        className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto [mask-image:linear-gradient(90deg,#000_85%,transparent)] px-5 pb-1 sm:mx-0 sm:justify-center sm:[mask-image:none] sm:px-0"
      >
        {categories.map((cat, i) => {
          const selected = cat.id === active
          return (
            <button
              key={cat.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={selected}
              aria-controls={`panel-${cat.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(cat.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-500 ${
                selected
                  ? "bg-cocoa-900 text-cream-50"
                  : "text-cocoa-700 hover:bg-cream-200 hover:text-cocoa-900"
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {categories.map((cat) => (
        <div
          key={cat.id}
          role="tabpanel"
          id={`panel-${cat.id}`}
          aria-labelledby={`tab-${cat.id}`}
          hidden={cat.id !== active}
          tabIndex={0}
          className="mt-10 outline-none"
        >
          <ul className="grid gap-6 min-[540px]:grid-cols-2 lg:grid-cols-3">
            {cat.cakes.map((cake, i) => (
              <li key={cake.slug}>
                <Reveal delay={i * 120}>
                  <CakeCard
                    cake={cake}
                    hasPhoto={photos.includes(cake.image)}
                  />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="mt-12 text-center">
        <Link
          href="/menu"
          className="text-sm font-semibold text-cocoa-800 underline decoration-cocoa-800/25 underline-offset-4 hover:decoration-cocoa-800"
        >
          See the full menu
        </Link>
      </p>
    </div>
  )
}

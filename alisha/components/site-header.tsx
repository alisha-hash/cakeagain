"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { NAV, SITE } from "@/lib/site"

/** Wordmark: "Adùn" in the display serif, with a small spaced tagline. */
export function Logo({
  className = "",
  tone = "dark",
}: {
  className?: string
  tone?: "dark" | "light"
}) {
  const light = tone === "light"
  return (
    <Link
      href="/"
      aria-label={`${SITE.name}, home`}
      className={`inline-flex flex-col leading-none ${className}`}
    >
      <span
        className={`font-display text-[30px] font-medium tracking-[-0.02em] italic ${
          light ? "text-cream-50" : "text-cocoa-900"
        }`}
        style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
      >
        {SITE.shortName}
      </span>
      <span
        className={`mt-1 pl-0.5 text-[9px] font-semibold tracking-[0.32em] uppercase ${
          light ? "text-gold-300" : "text-copper-500"
        }`}
      >
        {SITE.tagline}
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // close the phone menu with Escape, or when the page changes
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])
  const isActive = (href: string) => !href.includes("#") && pathname === href

  return (
    <header className="relative z-30">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-5 lg:px-10">
        <Logo />

        <nav
          aria-label="Main"
          className="ml-6 hidden flex-1 items-center justify-center gap-7 lg:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-[13px] font-medium transition-colors hover:text-copper-500 ${
                isActive(item.href) ? "text-copper-500" : "text-cocoa-800"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-5 md:flex lg:ml-0">
          <div className="text-right leading-tight">
            <a
              href={SITE.phoneHref}
              className="font-display text-sm font-bold text-cocoa-900 hover:text-copper-500"
            >
              {SITE.phoneDisplay}
            </a>
            <p className="text-[10px] text-cocoa-500">Call or WhatsApp</p>
          </div>
          <Link
            href="/order"
            className="rounded-full bg-copper-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-copper-600"
          >
            Order a cake
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-auto grid size-10 place-items-center rounded-full border border-cocoa-800/15 text-cocoa-800 md:ml-0 lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-4 top-full rounded-2xl bg-cream-50 p-5 shadow-xl shadow-cocoa-900/10 lg:hidden"
        >
          <ul className="grid gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block rounded-lg px-3 py-2 font-medium text-cocoa-800 hover:bg-cream-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-cocoa-800/10 pt-4">
            <a
              href={SITE.phoneHref}
              className="font-display text-sm font-bold text-cocoa-900"
            >
              {SITE.phoneDisplay}
            </a>
            <Link
              href="/order"
              onClick={() => setOpen(false)}
              className="rounded-full bg-copper-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Order a cake
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}

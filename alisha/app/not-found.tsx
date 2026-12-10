import Link from "next/link"

import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <>
      <div className="bg-[linear-gradient(180deg,#fff8ee_0%,#fbf1e1_100%)]">
        <SiteHeader />
      </div>
      <main className="grid min-h-[60vh] place-items-center bg-cream-100 px-5 py-24 text-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-copper-500 uppercase">
            Page not found
          </p>
          <h1
            className="mt-3 font-display text-5xl font-semibold text-cocoa-900"
            style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
          >
            This slice is{" "}
            <em className="font-normal text-copper-500 italic">missing</em>
          </h1>
          <p className="mx-auto mt-5 max-w-sm text-cocoa-700">
            The page you are looking for has moved or no longer exists.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white hover:bg-copper-600"
            >
              Back to home
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-cocoa-900/20 px-7 py-3.5 text-sm font-semibold text-cocoa-900 hover:border-cocoa-900/40"
            >
              See the menu
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}

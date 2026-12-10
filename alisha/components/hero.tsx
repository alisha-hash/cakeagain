import Image from "next/image"
import Link from "next/link"

import { DRIP_HEIGHT, HoneyDrip } from "@/components/honey-drip"
import { SiteHeader } from "@/components/site-header"
import { Tilt } from "@/components/tilt"
import { SITE } from "@/lib/site"

// how much of the caramel band overlaps the bottom of the hero, in drip units
const DRIP_OVERLAP = 70
const dripLift = ((DRIP_OVERLAP / DRIP_HEIGHT) * 100).toFixed(2)

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff8ee_0%,#fbf1e1_100%)]"
      >
        <SiteHeader />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pt-10 pb-10 md:grid-cols-[1.05fr_1fr] md:pt-8 md:pb-14 lg:px-10">
          {/* copy */}
          <div className="relative z-20 max-w-xl">
            <h1
              className="font-display text-[40px] leading-[0.98] font-semibold tracking-[-0.02em] text-cocoa-900 min-[400px]:text-[44px] sm:text-6xl lg:text-[76px]"
              style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
            >
              The healthiest{" "}
              <em className="font-normal text-copper-500 italic">cakes</em>
            </h1>

            <p className="mt-4 text-lg text-cocoa-700">
              baked fresh in{" "}
              <span className="font-semibold text-cocoa-900">{SITE.city}</span>,
              delivered across the city
            </p>

            <p className="mt-6 max-w-[26rem] text-base leading-relaxed text-cocoa-700">
              You eat well most of the time, but every so often you want
              something sweet. These cakes are for exactly that moment.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-500"
              >
                View the menu
                <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                  <path
                    d="M3 8h10m-4-4 4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <a
                href="#ingredients"
                className="text-sm font-semibold text-cocoa-800 underline decoration-cocoa-800/25 underline-offset-4 hover:decoration-cocoa-800"
              >
                What goes into them
              </a>
            </div>
          </div>

          {/* photo; the caramel band flows over its base */}
          <figure className="relative z-0 mx-auto w-full max-w-[340px] min-w-0 sm:max-w-[400px] md:mr-0 md:max-w-[440px]">
            <Tilt className="rounded-[28px]" max={6}>
              <Image
                src="/images/hero-cake.jpg"
                alt="Vanilla cream cake decorated with fresh strawberries on a wooden cake stand"
                width={452}
                height={678}
                preload
                sizes="(min-width: 768px) 440px, 100vw"
                className="block aspect-[4/5] h-auto w-full rotate-[1.5deg] rounded-[28px] object-cover object-[50%_30%] shadow-[0_24px_50px_-20px_rgba(74,40,20,0.45)]"
              />
              <figcaption className="absolute top-6 left-3 -rotate-[4deg] [transform:translateZ(60px)] rounded-full bg-cream-50 px-4 py-2 font-display text-[15px] text-cocoa-800 italic shadow-[0_10px_24px_-10px_rgba(74,40,20,0.5)] sm:top-8 sm:-left-10">
                Strawberry &amp; vanilla cream
              </figcaption>
            </Tilt>
          </figure>
        </div>
      </section>

      {/* The caramel band. It sits outside the clipped hero so the drips (and
          the drops that fall from them) can hang over the next section. */}
      <div className="pointer-events-none relative z-10 h-0 overflow-x-clip">
        {/* Up to 1440px the drip scales with the screen. Wider than that it
            stays 1440px and repeats either side, so drips never get huge. */}
        <div className="absolute top-0 left-1/2 flex -translate-x-1/2">
          {[0, 1, 2].map((i) => (
            <HoneyDrip
              key={i}
              idPrefix={`drip-${i}`}
              className={`h-auto max-w-none shrink-0 ${
                i === 1
                  ? "w-[200vw] sm:w-[140vw] md:w-[min(100vw,1440px)]"
                  : "hidden w-[1440px] min-[1440px]:block"
              }`}
              style={{ translate: `0 -${dripLift}%` }}
            />
          ))}
        </div>
      </div>
    </>
  )
}

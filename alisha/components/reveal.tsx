"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Brings content into place with a short 3D turn when it scrolls into view.
 * Content stays visible if JavaScript is off or motion is reduced.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode
  delay?: number // ms
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // only hide things that are still below the fold
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return

    setState("hidden")
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown")
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="h-full [perspective:1200px]">
      <div
        ref={ref}
        data-reveal={state}
        style={{ transitionDelay: state === "shown" ? `${delay}ms` : "0ms" }}
        className={`reveal h-full ${className}`}
      >
        {children}
      </div>
    </div>
  )
}

"use client"

import { useEffect, useRef } from "react"

/**
 * 3D tilt that follows the pointer, with a soft moving light.
 *
 * Children can sit at different depths with `[transform:translateZ(40px)]`,
 * so they float above the surface as it tilts. Turned off on touch screens
 * and for people who prefer reduced motion.
 */
export function Tilt({
  children,
  className = "",
  max = 8, // degrees
  glare = true,
}: {
  children: React.ReactNode
  className?: string
  max?: number
  glare?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!canHover.matches || reduced.matches) return

    let frame = 0
    function onMove(e: PointerEvent) {
      const rect = el!.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width // 0..1
      const y = (e.clientY - rect.top) / rect.height
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el!.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`)
        el!.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`)
        el!.style.setProperty("--gx", `${x * 100}%`)
        el!.style.setProperty("--gy", `${y * 100}%`)
      })
    }
    function onEnter() {
      el!.dataset.tilting = "true"
    }
    function onLeave() {
      cancelAnimationFrame(frame)
      delete el!.dataset.tilting
      el!.style.setProperty("--rx", "0deg")
      el!.style.setProperty("--ry", "0deg")
    }

    el.addEventListener("pointerenter", onEnter)
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener("pointerenter", onEnter)
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerleave", onLeave)
    }
  }, [max])

  return (
    <div className="h-full [perspective:1100px]">
      <div
        ref={ref}
        className={`tilt relative [transform-style:preserve-3d] ${className}`}
      >
        {children}
        {glare && <span aria-hidden className="tilt-glare" />}
      </div>
    </div>
  )
}

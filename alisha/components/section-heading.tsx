/** Eyebrow + serif heading used at the top of every section and page. */
export function SectionHeading({
  id,
  eyebrow,
  children,
  intro,
  align = "left",
  as: Tag = "h2",
}: {
  id?: string
  eyebrow?: string
  children: React.ReactNode
  intro?: React.ReactNode
  align?: "left" | "center"
  as?: "h1" | "h2"
}) {
  const centered = align === "center"
  return (
    <header
      className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.18em] text-copper-500 uppercase">
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={`mt-3 font-display leading-[1.05] font-semibold tracking-[-0.015em] text-cocoa-900 ${
          Tag === "h1" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
        }`}
        style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144" }}
      >
        {children}
      </Tag>
      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed text-cocoa-700 ${
            centered ? "mx-auto max-w-lg" : "max-w-lg"
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  )
}

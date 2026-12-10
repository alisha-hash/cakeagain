const BENEFITS = [
  {
    title: "Fits right into",
    detail: "a balanced, healthy diet",
    icon: (
      // cupcake
      <path d="M8 14h16l-2 12H10L8 14Zm-1-1c0-5 4-8 9-8s9 3 9 8M16 5V3m-4 11 1 12m7-12-1 12" />
    ),
  },
  {
    title: "Keto-friendly",
    detail: "and genuinely nourishing",
    icon: (
      // keto badge
      <>
        <rect x="5" y="5" width="22" height="22" rx="5" />
        <path d="M11 11v10m0-5 5-5m-5 5 5 5m4-10v10m0-10h3m-3 5h2.5m-2.5 5h3" />
      </>
    ),
  },
  {
    title: "No refined sugar",
    detail: "and no gluten",
    icon: (
      // wheat, crossed out
      <>
        <path d="M16 28V10m0 4c-3-1-4-3-4-6 3 1 4 3 4 6Zm0 0c3-1 4-3 4-6-3 1-4 3-4 6Zm0 6c-3-1-4-3-4-6 3 1 4 3 4 6Zm0 0c3-1 4-3 4-6-3 1-4 3-4 6Zm0-12V5" />
        <path d="M5 27 27 5" />
      </>
    ),
  },
]

export function BenefitsStrip() {
  return (
    <section
      id="benefits"
      aria-label="Why our cakes"
      className="relative bg-cream-100"
    >
      <ul className="relative z-20 mx-auto grid max-w-5xl gap-6 px-5 pt-32 pb-10 sm:grid-cols-3 sm:pt-40 lg:px-10 lg:pt-44 xl:pt-56">
        {BENEFITS.map((b) => (
          <li
            key={b.title}
            className="flex items-center gap-4 sm:justify-center"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cream-50 text-copper-500 shadow-sm shadow-cocoa-900/5">
              <svg
                viewBox="0 0 32 32"
                className="size-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {b.icon}
              </svg>
            </span>
            <p className="text-sm leading-snug text-cocoa-800">
              <span className="font-semibold">{b.title}</span>
              <br />
              <span className="text-cocoa-700">{b.detail}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

import Link from "next/link"

import { SectionHeading } from "@/components/section-heading"
import { SiteHeader } from "@/components/site-header"

/** Top of every inner page: site header, breadcrumb and page title. */
export function PageHeader({
  title,
  eyebrow,
  intro,
  crumb,
}: {
  title: React.ReactNode
  eyebrow?: string
  intro?: React.ReactNode
  crumb: string
}) {
  return (
    <div className="border-b border-cocoa-900/8 bg-[linear-gradient(180deg,#fff8ee_0%,#fbf1e1_100%)]">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-14 md:pt-12 md:pb-20 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-cocoa-500">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-copper-500">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-cocoa-800">
              {crumb}
            </li>
          </ol>
        </nav>
        <SectionHeading as="h1" eyebrow={eyebrow} intro={intro}>
          {title}
        </SectionHeading>
      </div>
    </div>
  )
}

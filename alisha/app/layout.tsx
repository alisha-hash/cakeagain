import type { Metadata, Viewport } from "next"
import { Fraunces, Manrope } from "next/font/google"

import "./globals.css"
import { SiteFooter } from "@/components/site-footer"
import { SITE } from "@/lib/site"

const fontDisplay = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
})

const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Healthier cakes in Lagos`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Healthier cakes baked to order in Lagos: natural ingredients, Nigerian cocoa, no refined sugar. Delivery across Lagos.",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf1e1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-NG"
      // browser extensions often add attributes to <html> before React loads
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontSans.variable} font-sans antialiased`}
    >
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}

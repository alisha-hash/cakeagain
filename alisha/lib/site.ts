/**
 * Business details used across the site.
 *
 * ⚠️ Every value here is a placeholder. Replace the phone, WhatsApp number,
 * email, address, hours and social handles with the real ones before launch.
 */

export const SITE = {
  name: "Adùn Patisserie",
  shortName: "Adùn",
  // Yoruba: àdùn = sweetness, deliciousness
  tagline: "Patisserie · Lagos",
  city: "Lagos",
  phoneDisplay: "+234 800 000 0000",
  phoneHref: "tel:+2348000000000",
  // international format, digits only, no "+" (used for wa.me links)
  whatsapp: "2348000000000",
  email: "hello@adunpatisserie.ng",
  address: "Lekki Phase 1, Lagos",
  hours: [
    { days: "Monday – Friday", time: "8:00 – 19:00" },
    { days: "Saturday", time: "9:00 – 18:00" },
    { days: "Sunday", time: "12:00 – 17:00" },
  ],
  instagram: "https://instagram.com/adunpatisserie",
  instagramHandle: "@adunpatisserie",
  orderNoticeHours: 48,
}

/** Lagos delivery zones and fees (₦). */
export const DELIVERY_ZONES = [
  { area: "Lekki, Ajah & VI", fee: 3500 },
  { area: "Ikoyi & Lagos Island", fee: 4000 },
  { area: "Yaba, Surulere & Ebute Metta", fee: 5000 },
  { area: "Ikeja, Maryland & Gbagada", fee: 6000 },
  { area: "Festac, Apapa & beyond", fee: 7500 },
]

export const NAV = [
  { label: "Cakes", href: "/#cakes" },
  { label: "Menu", href: "/menu" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Delivery", href: "/#delivery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
]

/** Opens WhatsApp (app or web) with a message already typed out. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`
}

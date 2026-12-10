/**
 * Customer reviews.
 *
 * ⚠️ These are SAMPLES so the layout can be seen. Publishing invented reviews
 * misleads customers (and breaks consumer-protection rules), so while
 * `sample: true` the site labels each card "Sample review".
 * Replace them with real customer reviews (with permission), then set
 * `sample: false` or remove the field.
 */

export type Review = {
  quote: string
  name: string
  detail: string
  sample?: boolean
}

export const REVIEWS: Review[] = [
  {
    quote:
      "Replace this with a real review from a customer, in their own words: what they ordered and what they thought of it.",
    name: "Customer name",
    detail: "Area, Lagos · cake ordered",
    sample: true,
  },
  {
    quote:
      "A second real review goes here. Short and specific reviews (the occasion, the flavour, the delivery) work best.",
    name: "Customer name",
    detail: "Area, Lagos · cake ordered",
    sample: true,
  },
  {
    quote:
      "A third real review goes here. You can copy one from Google, Instagram or WhatsApp, with the customer's permission.",
    name: "Customer name",
    detail: "Area, Lagos · cake ordered",
    sample: true,
  },
]

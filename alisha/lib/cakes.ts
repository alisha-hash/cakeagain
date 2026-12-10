/**
 * The menu.
 *
 * ⚠️ Names, descriptions, weights and prices are placeholders: replace them
 * with the real menu. Photos go in /public/images/cakes/ using the file name in
 * `image`; until a file exists the card shows a neutral "photo coming soon" tile.
 */

import { formatNaira } from "@/lib/site"

export type Cake = {
  slug: string
  name: string
  description: string
  weight: string
  servings: string
  price: number // naira
  image: string // path under /public
  /** which part of the photo to keep when it is cropped (CSS object-position) */
  focus?: string
}

export type CakeCategory = {
  id: string
  label: string
  cakes: Cake[]
}

export const CAKE_CATEGORIES: CakeCategory[] = [
  {
    id: "cheesecakes",
    label: "Cheesecakes",
    cakes: [
      {
        slug: "strawberry-cheesecake",
        name: "Strawberry cheesecake",
        description:
          "No-bake strawberry cream cheese filling on a biscuit base, ringed with whipped cream and halved fresh strawberries.",
        weight: "1.2 kg",
        servings: "8–10 slices",
        price: 28000,
        image: "/images/cakes/strawberry-cheesecake.jpg",
      },
      {
        slug: "blueberry-cheesecake",
        name: "Blueberry cheesecake",
        description:
          "Baked vanilla cheesecake with whole blueberries folded through, finished with a glossy blueberry compote.",
        weight: "1.2 kg",
        servings: "8–10 slices",
        price: 30000,
        image: "/images/cakes/blueberry-cheesecake.jpg",
      },
      {
        slug: "raspberry-cheesecake",
        name: "Raspberry cheesecake",
        description:
          "Classic baked cheesecake on a dark biscuit crust, piled high with raspberries in a light raspberry glaze.",
        weight: "1.2 kg",
        servings: "8–10 slices",
        price: 30000,
        image: "/images/cakes/raspberry-cheesecake.jpg",
      },
    ],
  },
  {
    id: "celebration",
    label: "Celebration cakes",
    cakes: [
      {
        slug: "strawberry-vanilla",
        name: "Strawberry & vanilla",
        description:
          "Wholewheat vanilla sponge, light yoghurt cream and fresh strawberries around the sides.",
        weight: "1.5 kg",
        servings: "12–15 slices",
        price: 35000,
        image: "/images/cakes/strawberry-vanilla.jpg",
      },
      {
        slug: "red-velvet",
        name: "Red velvet",
        description:
          "Red velvet sponge finished in red velvet crumb, topped with cream cheese swirls and fresh strawberries.",
        weight: "1.5 kg",
        servings: "12–15 slices",
        price: 36000,
        image: "/images/cakes/red-velvet.jpg",
        focus: "50% 55%",
      },
      {
        slug: "coconut-pineapple",
        name: "Coconut & pineapple",
        description:
          "Coconut sponge and pineapple under whipped cream, rolled in toasted coconut and crowned with pineapple wedges.",
        weight: "1.5 kg",
        servings: "12–15 slices",
        price: 35000,
        image: "/images/cakes/coconut-pineapple.jpg",
        focus: "50% 35%",
      },
    ],
  },
  {
    id: "bento",
    label: "Bento cakes",
    cakes: [
      {
        slug: "chocolate-bento",
        name: "Chocolate bento",
        description:
          "A small cake for two: Ondo cocoa sponge under glossy chocolate ganache, with your message and little hearts piped on top.",
        weight: "450 g",
        servings: "2–4 slices",
        price: 13000,
        image: "/images/cakes/chocolate-bento.jpg",
        focus: "50% 45%",
      },
      {
        slug: "red-velvet-bento",
        name: "Red velvet bento",
        description:
          "Our red velvet as a lunchbox-size cake, with velvet crumb coating and your message piped in cream cheese.",
        weight: "450 g",
        servings: "2–4 slices",
        price: 13500,
        image: "/images/cakes/red-velvet-bento.jpg",
        focus: "50% 45%",
      },
      {
        slug: "vanilla-bento",
        name: "Bento & cupcakes gift box",
        description:
          "A vanilla bento with your name and a birthday topper, boxed with four cream-and-berry cupcakes. A ready-made gift.",
        weight: "Bento + 4 cupcakes",
        servings: "4–6 people",
        price: 18500,
        image: "/images/cakes/vanilla-bento.jpg",
      },
    ],
  },
  {
    id: "mousse",
    label: "Mousse cakes",
    cakes: [
      {
        slug: "ondo-chocolate-mousse",
        name: "Ondo chocolate mousse",
        description:
          "Dark chocolate mousse made with Nigerian cocoa, on a crunchy tiger-nut and almond base.",
        weight: "1.1 kg",
        servings: "8–10 slices",
        price: 38000,
        image: "/images/cakes/ondo-chocolate-mousse.jpg",
        focus: "50% 55%",
      },
      {
        slug: "mango-passionfruit",
        name: "Mango & passion fruit pots",
        description:
          "Layers of mango, passion fruit and light coconut cream in glass jars, topped with toasted coconut.",
        weight: "2 × 250 g jars",
        servings: "2 pots",
        price: 9000,
        image: "/images/cakes/mango-passionfruit.jpg",
      },
      {
        slug: "zobo-mousse",
        name: "Zobo & pineapple mousse",
        description:
          "Hibiscus (zobo) mousse with a little ginger and a bright pineapple centre, sweetened with dates.",
        weight: "1.1 kg",
        servings: "8–10 slices",
        price: 40000,
        image: "/images/cakes/zobo-mousse.jpg",
        focus: "45% 50%",
      },
    ],
  },
]

export const ALL_CAKES = CAKE_CATEGORIES.flatMap((c) => c.cakes)

export function findCake(slug: string | undefined) {
  return ALL_CAKES.find((c) => c.slug === slug)
}

export const formatPrice = formatNaira

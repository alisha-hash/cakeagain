/**
 * What goes into the cakes. Shown on the home page (short) and on
 * /ingredients (long).
 *
 * ⚠️ Placeholder copy: check every claim (sourcing, farms, states) with the
 * kitchen before launch.
 */

export type Ingredient = {
  name: string
  short: string
  long: string
}

export const INGREDIENTS: Ingredient[] = [
  {
    name: "Ondo cocoa",
    short: "Nigerian cocoa for deep chocolate flavour with less sugar.",
    long: "Our chocolate sponges, ganache and mousse start with cocoa grown in Ondo State. Good cocoa tastes rich on its own, so we need far less sugar to make a chocolate cake taste like chocolate.",
  },
  {
    name: "Dates & honey",
    short: "Natural sweetness instead of refined white sugar.",
    long: "We sweeten with date purée and local honey. They bring caramel and floral notes, fibre and minerals, and a gentler sweetness than refined sugar.",
  },
  {
    name: "Tiger nut (aya)",
    short: "Naturally sweet, gluten-free flour and milk.",
    long: "Tiger nut flour gives our bases a nutty crunch without wheat, and tiger nut milk replaces some of the dairy in our creams. It is naturally sweet and rich in fibre.",
  },
  {
    name: "Wholewheat & almond flour",
    short: "More fibre and protein than plain white flour.",
    long: "Our sponges use a blend of wholewheat and almond flour. You get a softer, more filling cake with more fibre and protein in every slice.",
  },
  {
    name: "Fresh fruit",
    short: "Mango, pineapple, strawberries and berries, bought fresh.",
    long: "We buy fruit fresh for each day of baking: mango and pineapple from local markets, strawberries and berries from trusted suppliers. No canned fillings, no artificial colour.",
  },
  {
    name: "Yoghurt & cream cheese",
    short: "Light, tangy creams in place of heavy buttercream.",
    long: "Most of our frostings are built on Greek-style yoghurt and cream cheese. They are lighter than buttercream, with more protein and a fresh, tangy taste.",
  },
  {
    name: "Coconut",
    short: "Coconut milk and cream for dairy-free fillings.",
    long: "Fresh coconut milk and cream let us make rich, smooth fillings for guests who avoid dairy, and they pair naturally with mango and pineapple.",
  },
  {
    name: "Free-range eggs",
    short: "From farms in Ogun State, delivered weekly.",
    long: "Our eggs come from free-range farms in Ogun State. Fresher eggs give a lighter sponge and a better taste.",
  },
]

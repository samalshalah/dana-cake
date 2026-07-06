/**
 * defaults.ts
 *
 * Every hardcoded user-facing string lives here. Admin-overridable settings
 * always take precedence — these are the fallbacks when settings are empty.
 *
 * This file is the neutral white-label fallback layer. Real storefronts should
 * override these values through admin settings, database seed data, or
 * deployment environment variables.
 */

export const DEFAULTS = {
  // --- Brand basics ---
  storeName: "Dana's Cake Shoppe",
  tagline: "Custom cakes, cupcakes, and desserts made for life's sweetest moments.",

  // --- City / region context (drives local SEO copy) ---
  city: "Leesburg",
  state: "VA",

  // --- Ordering model ---
  // Configure this per market: pickup, delivery, consultations, tastings, etc.
  legalModelName: "bakery pickup and custom order policies",
  welcomePopupMessage:
    "Welcome to {store}. Browse cakes, cupcakes, desserts, and custom order options.",
  termsText:
    "I agree to the pickup, delivery, and custom order policies for this bakery order.",
  checkoutFooter: "Pickup times and custom orders are confirmed by the bakery team.",
  cashOnlyNotice: "Pickup and delivery details are confirmed after your order is reviewed.",

  // --- Homepage hero ---
  heroBadge: "Leesburg Custom Cakes",
  heroHeadline: "Dana's Cake Shoppe",
  heroSubheadline:
    "Custom cakes, wedding cakes, cupcakes, desserts, cake pops, and party sweets from a Leesburg bakery built around celebration.",
  heroCtaPrimary: "Order Online",
  heroCtaSecondary: "Request a Custom Cake",

  // --- Section labels ---
  categoriesLabel: "Browse The Bakery",
  categoriesTitle: "Choose cakes, cupcakes, desserts, and party sweets.",
  whyUsLabel: "Why Dana's",
  whyUsTitle: "A bakery experience designed around your event.",
  whyUsSubtitle:
    "We combine thoughtful design, reliable pickup scheduling, and made-for-you dessert options for birthdays, weddings, showers, classes, and seasonal celebrations.",
  testimonialsLabel: "Testimonials",
  testimonialsTitle: "What Customers Say",
  newsletterLabel: "Stay In The Know",
  newsletterTitle: "Join The Sweet List",
  newsletterSubtitle:
    "Subscribe for seasonal specials, class announcements, and bakery updates directly to your inbox.",

  // --- SEO ---
  seoTitleTemplate: "{page} | {store} | {city}",
  seoMetaDescription:
    "{store} is a Leesburg bakery offering custom cakes, wedding cakes, cupcakes, desserts, and online preorders.",

  // --- Order confirmation prefix ---
  // Each storefront should change this. Format: e.g. "WL-AB12CD"
  confirmationCodePrefix: "DC-",
} as const;

export type Defaults = typeof DEFAULTS;

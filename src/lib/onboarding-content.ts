import type { SiteSettings } from "./types";
import { resolveShopConfig, toPersistedShopConfig } from "./shop-config";

export interface OnboardingBusinessInput {
  name: string;
  tagline: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  website: string;
  instagram: string;
  domain: string;
}

export interface OnboardingSettingsDraft {
  store: NonNullable<SiteSettings["store"]>;
  location: NonNullable<SiteSettings["location"]>;
  contact: NonNullable<SiteSettings["contact"]>;
  homepage_sections: NonNullable<SiteSettings["homepage_sections"]>;
  about: NonNullable<SiteSettings["about"]>;
  location_page: NonNullable<SiteSettings["location_page"]>;
  contact_page: NonNullable<SiteSettings["contact_page"]>;
  faqs: NonNullable<SiteSettings["faqs"]>;
  seo: NonNullable<SiteSettings["seo"]>;
  shop_config: NonNullable<SiteSettings["shop_config"]>;
}

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

function normalizeDomain(value: string): string {
  return clean(value)
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/g, "");
}

function joinLocation(city: string, state: string): string {
  const parts = [clean(city), clean(state)].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "your area";
}

function joinAddress(input: OnboardingBusinessInput): string {
  const cityStateZip = [clean(input.city), clean(input.state), clean(input.zip)]
    .filter(Boolean)
    .join(" ");
  return [clean(input.address), cityStateZip].filter(Boolean).join(", ");
}

function fallbackBusiness(input: OnboardingBusinessInput) {
  const name = clean(input.name) || "Your Store";
  const city = clean(input.city) || "your city";
  const state = clean(input.state);
  const market = joinLocation(city, state);
  const tagline =
    clean(input.tagline) ||
    `Custom cakes, cupcakes, desserts, and celebration sweets in ${market}.`;

  return { name, city, state, market, tagline };
}

export function buildInitialOnboardingBusiness(
  settings: SiteSettings
): OnboardingBusinessInput {
  return {
    name: settings.store?.name ?? "",
    tagline: settings.store?.tagline ?? "",
    address: settings.location?.address ?? settings.store?.address ?? "",
    city: settings.location?.city ?? settings.seo?.city ?? "",
    state: settings.location?.state ?? "",
    zip: settings.location?.zip ?? "",
    phone:
      settings.location?.phone ??
      settings.contact?.phone ??
      settings.store?.phone ??
      "",
    email:
      settings.contact?.email ??
      settings.store?.order_confirmation_email ??
      "",
    website: settings.store?.website ?? "",
    instagram: settings.contact?.instagram ?? settings.store?.instagram ?? "",
    domain: settings.seo?.canonical_domain ?? settings.store?.custom_domain ?? "",
  };
}

export function generateOnboardingSettingsDraft(
  input: OnboardingBusinessInput,
  existing: SiteSettings = {}
): OnboardingSettingsDraft {
  const { name, city, state, market, tagline } = fallbackBusiness(input);
  const address = joinAddress(input);
  const domain = normalizeDomain(input.domain || input.website);
  const phone = clean(input.phone);
  const email = clean(input.email);
  const instagram = clean(input.instagram);

  const metaDescription =
    `${name} is a bakery in ${market} with custom cakes, wedding cakes, cupcakes, desserts, seasonal specials, and simple pickup planning.`
      .replace(/\s+/g, " ")
      .trim();
  const currentShopConfig = resolveShopConfig(existing);

  return {
    store: {
      ...(existing.store ?? {}),
      name,
      tagline,
      address,
      phone,
      website: clean(input.website),
      instagram,
      custom_domain: domain,
      footer_text:
        existing.store?.footer_text ||
        `${name} serves ${market} with custom cakes, cupcakes, desserts, and a smooth pickup experience.`,
      age_gate_message:
        existing.store?.age_gate_message ||
        `Welcome to ${name}. Browse the bakery menu or request a custom cake quote.`,
      display_age_gate: existing.store?.display_age_gate ?? false,
    },
    location: {
      ...(existing.location ?? {}),
      title: `${name} Location`,
      subtitle: `Visit ${name} in ${market}.`,
      address,
      city,
      state,
      zip: clean(input.zip),
      phone,
    },
    contact: {
      ...(existing.contact ?? {}),
      title: `Contact ${name}`,
      subtitle: `Questions about cakes, pickup, delivery, or availability? Reach out to ${name}.`,
      email,
      phone,
      instagram,
    },
    homepage_sections: {
      ...(existing.homepage_sections ?? {}),
      hero: {
        ...(existing.homepage_sections?.hero ?? {}),
        visible: true,
        badge: `${market} Custom Cakes`,
        headline: name,
        subheadline: tagline,
        cta_primary: "Shop Menu",
        cta_primary_link: "/shop",
        cta_secondary: "Request Custom Cake",
        cta_secondary_link: "/custom-cake-inquiry",
      },
      categories: {
        ...(existing.homepage_sections?.categories ?? {}),
        visible: true,
        label: "Browse The Bakery",
        title: "Shop by product type, occasion, flavor, and collection.",
        subtitle: `Explore ${name}'s bakery menu with simple filters for the way customers plan celebrations.`,
        columns: existing.homepage_sections?.categories?.columns ?? 4,
        mobile_columns: existing.homepage_sections?.categories?.mobile_columns ?? 2,
        card_size: existing.homepage_sections?.categories?.card_size ?? "sm",
        show_quick_links: true,
      },
      featured: {
        ...(existing.homepage_sections?.featured ?? {}),
        visible: true,
        label: "Featured Cakes",
        title: "Popular picks from the bakery menu.",
        subtitle: `Browse current ${name} menu items and discover cakes, cupcakes, desserts, and seasonal specials.`,
      },
      why_us: {
        ...(existing.homepage_sections?.why_us ?? {}),
        visible: true,
        label: "Why Shop With Us",
        title: `A better bakery ordering experience in ${market}.`,
        subtitle: `${name} focuses on clear cake details, local service, and simple inquiry and preorder flows.`,
      },
      newsletter: {
        ...(existing.homepage_sections?.newsletter ?? {}),
        visible: true,
        label: "Stay Updated",
        title: `Get ${name} bakery updates.`,
        subtitle:
          "Stay close to new arrivals, limited drops, and store updates from the team.",
      },
    },
    about: {
      ...(existing.about ?? {}),
      title: `About ${name}`,
      subtitle: `${name} is built around a clear, local, celebration-first bakery experience.`,
      headline: `Serving ${market} with custom cakes and desserts.`,
      content:
        `${name} helps customers plan celebration desserts with confidence. The menu is organized around product type, flavor, servings, availability, and simple pickup planning.\n\n` +
        `Our goal is to make every celebration easier: customers can browse cakes and desserts, compare options, request custom quotes, and prepare orders before pickup.`,
      mission:
        "Make cake and dessert ordering simple, transparent, and locally useful for every customer.",
      vision:
        "Become the easiest local bakery menu for customers to discover, compare, request, and order from.",
      highlights: [
        "Live menu organized by product type, collection, occasion, and design tag",
        "SEO-ready product, category, and brand pages",
        "Simple preorder and inquiry flows with clear bakery information",
      ],
      show_story: true,
      show_mission: true,
      show_vision: true,
      show_highlights: true,
      show_stats: existing.about?.show_stats ?? true,
    },
    location_page: {
      ...(existing.location_page ?? {}),
      h1: `${name} in ${market}`,
      subtitle: `Find ${name}, review store details, and plan your pickup.`,
      intro:
        address.length > 0
          ? `${name} is located at ${address}. Browse the bakery menu before visiting so your pickup is quick and simple.`
          : `Browse the ${name} bakery menu before visiting so your pickup is quick and simple.`,
      show_hours: existing.location_page?.show_hours ?? true,
      show_map: existing.location_page?.show_map ?? true,
      cta_text: "Shop Menu",
    },
    contact_page: {
      ...(existing.contact_page ?? {}),
      h1: `Contact ${name}`,
      subtitle: "Questions about cakes, pickup, delivery, or bakery details?",
      intro:
        `${name} is here to help customers understand the bakery menu, custom cake options, availability, and pickup process before they arrive.`
          .replace(/\s+/g, " ")
          .trim(),
      success_message:
        existing.contact_page?.success_message ||
        `Thanks for contacting ${name}. The team will review your message as soon as possible.`,
      show_form: existing.contact_page?.show_form ?? true,
    },
    faqs: {
      ...(existing.faqs ?? {}),
      title: `${name} FAQs`,
      subtitle: "Helpful answers for new and returning customers.",
      items: [
        {
          id: "onboarding-custom-cakes",
          question: `How do I request a custom cake from ${name}?`,
          answer:
            "Use the custom cake request form with your event date, guest count, design ideas, flavor preferences, budget, and pickup or delivery needs.",
          category: "Custom Cakes",
          published: true,
        },
        {
          id: "onboarding-ordering",
          question: "How do I place an online order?",
          answer:
            "Browse the bakery menu, add simple preorder items to your cart, and submit your pickup request. Availability may change as the menu updates.",
          category: "Ordering",
          published: true,
        },
        {
          id: "onboarding-products",
          question: "Can I shop by product type, occasion, or flavor?",
          answer:
            "Yes. The menu can be filtered by product type, collection, occasion, design tag, price, availability, and flavor-related text.",
          category: "Menu",
          published: true,
        },
        {
          id: "onboarding-location",
          question: `Where is ${name} located?`,
          answer:
            address.length > 0
              ? `${name} is located at ${address}. Check the location page for current details before visiting.`
              : `Check the location page for current ${name} store details before visiting.`,
          category: "Location",
          published: true,
        },
        {
          id: "onboarding-pricing",
          question: "Are menu prices and products always current?",
          answer:
            "The website is designed to show live inventory, but product availability and pricing can change. The store team confirms final details during pickup.",
          category: "Menu",
          published: true,
        },
      ],
    },
    seo: {
      ...(existing.seo ?? {}),
      title_template: `{page} | ${name} | ${city}`,
      meta_description: metaDescription,
      canonical_domain: domain,
      city,
      robots_noindex: false,
      auto_structured_data: true,
      page_home: {
        ...(existing.seo?.page_home ?? {}),
        title: `${name} | Custom Cakes in ${market}`,
        description: metaDescription,
        h1: name,
      },
      page_shop: {
        ...(existing.seo?.page_shop ?? {}),
        title: `Bakery Menu in ${market} | ${name}`,
        description: `Browse the ${name} bakery menu by product type, collection, occasion, design tag, flavor, and availability. Plan your local pickup in ${market}.`,
        h1: `Bakery Menu in ${market}`,
      },
      page_product: {
        ...(existing.seo?.page_product ?? {}),
        title: `{product} | ${name}`,
        description: `View product type, collection, occasion, servings, flavors, dietary notes, and availability from the ${name} menu in ${market}.`,
      },
      page_category: {
        ...(existing.seo?.page_category ?? {}),
        title: `{category} Bakery Items | ${name}`,
        description: `Shop bakery categories from ${name}'s menu in ${market}.`,
      },
      page_brand: {
        ...(existing.seo?.page_brand ?? {}),
        title: `{brand} Bakery Collection | ${name}`,
        description: `Browse bakery collections currently available at ${name} in ${market}.`,
      },
      page_blog: {
        ...(existing.seo?.page_blog ?? {}),
        title: `${name} Blog | Cake Inspiration and Bakery Updates`,
        description: `Read ${name} updates, cake inspiration, dessert planning guides, and local bakery menu news for ${market}.`,
      },
    },
    shop_config: toPersistedShopConfig({
      ...currentShopConfig,
      h1: `Bakery Menu in ${market}`,
      subtitle: `Browse ${name}'s menu by product type, collection, occasion, and design tag.`,
      layout: currentShopConfig.layout ?? "responsive",
      sidebar: {
        ...currentShopConfig.sidebar,
        showInStockToggle: true,
      },
      card: {
        ...currentShopConfig.card,
        desktopColumns: 4,
        mobileColumns: 2,
      },
      pageSize: 24,
      showOutOfStock: false,
      showSearchBox: true,
      defaultSort: "featured",
      sortOptions: {
        ...currentShopConfig.sortOptions,
        featured: true,
        price_asc: true,
        price_desc: true,
        name_asc: true,
        name_desc: true,
      },
    }),
  };
}

import { DEFAULTS } from "./defaults";
import type { SeoConfig, SiteSettings } from "./types";

function valueOrFallback(value: string | undefined, fallback: string): string {
  const clean = value?.trim();
  return clean ? clean : fallback;
}

function cityState(city: string, state: string): string {
  if (!state || state === DEFAULTS.state) return city;
  return `${city}, ${state}`;
}

export function generateLocalSeoSettings(settings: SiteSettings): SeoConfig {
  const existing = settings.seo ?? {};
  const storeName = valueOrFallback(settings.store?.name, DEFAULTS.storeName);
  const city = valueOrFallback(
    settings.location?.city || existing.city,
    DEFAULTS.city
  );
  const state = valueOrFallback(settings.location?.state, DEFAULTS.state);
  const place = cityState(city, state);

  return {
    ...existing,
    title_template: "{page} | {store} | {city}",
    meta_description: `${storeName} is a bakery in ${place} offering custom cakes, wedding cakes, birthday cakes, cupcakes, desserts, cake pops, and seasonal preorder sweets.`,
    city,
    auto_structured_data: true,
    page_home: {
      ...(existing.page_home ?? {}),
      title: `${storeName} | Custom Cakes in ${place}`,
      description: `Order custom cakes, cupcakes, desserts, and seasonal specials from ${storeName} in ${place}. Request wedding cakes, birthday cakes, and dessert tables.`,
    },
    page_shop: {
      ...(existing.page_shop ?? {}),
      title: `Bakery Menu in ${place} | ${storeName}`,
      description: `Browse the ${storeName} bakery menu in ${place}. Filter cakes and desserts by product type, occasion, flavor, serving size, price, and availability.`,
    },
    page_product: {
      ...(existing.page_product ?? {}),
      title: `{product} | ${storeName} ${place}`,
      description: `View {product} from ${storeName} in ${place}. See product type, occasion, servings, flavor options, dietary notes, and ordering details.`,
    },
    page_category: {
      ...(existing.page_category ?? {}),
      title: `{page} Bakery Items | ${storeName} ${place}`,
      description: `Shop {page} from ${storeName} in ${place}. Browse cakes, cupcakes, desserts, seasonal specials, prices, and pickup details.`,
    },
    page_brand: {
      ...(existing.page_brand ?? {}),
      title: `{page} Collection | ${storeName} ${place}`,
      description: `Browse the {page} bakery collection at ${storeName} in ${place}. Compare menu items, occasion tags, flavors, and availability.`,
    },
    page_blog: {
      ...(existing.page_blog ?? {}),
      title: `Cake Inspiration | ${storeName} ${place}`,
      description: `Read ${storeName} bakery updates for ${place}, including cake design ideas, wedding dessert planning, pickup tips, FAQs, and local celebration guides.`,
    },
  };
}

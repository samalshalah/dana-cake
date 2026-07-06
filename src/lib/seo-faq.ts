import { DEFAULTS } from "./defaults";
import type { SiteSettings } from "./types";

interface FaqItem {
  question: string;
  answer: string;
}

export function buildCategoryFaqs(
  settings: SiteSettings,
  category: string
): FaqItem[] {
  const storeName = settings.store?.name || DEFAULTS.storeName;
  const city = settings.location?.city || settings.seo?.city || DEFAULTS.city;
  const pickupEnabled = settings.ordering?.pickup_enabled ?? true;
  const deliveryEnabled = settings.ordering?.delivery_enabled ?? false;
  const minOrder = settings.checkout_config?.min_order_amount;
  const orderMethod = deliveryEnabled
    ? "pickup or delivery"
    : pickupEnabled
    ? "pickup"
    : "local ordering";

  return [
    {
      question: `Where can I find ${category.toLowerCase()} in ${city}?`,
      answer: `${storeName} keeps a live ${category.toLowerCase()} menu for customers in ${city}. Product availability, pricing, and pickup status update from the bakery inventory.`,
    },
    {
      question: `Can I order ${category.toLowerCase()} online from ${storeName}?`,
      answer: `Yes. Browse the ${category.toLowerCase()} menu, add ready-to-order bakery items to your bag, and complete a ${orderMethod} order. Custom cakes and wedding cakes can be requested through the inquiry forms.`,
    },
    {
      question: "How much notice do custom cakes need?",
      answer: `${storeName} recommends placing custom cake requests as early as possible so the bakery can confirm design details, availability, and pickup timing.`,
    },
    ...(minOrder && minOrder > 0
      ? [
          {
            question: "Is there a minimum order amount?",
            answer: `${storeName} currently has a minimum order amount of $${minOrder}. This can be changed anytime in checkout settings.`,
          },
        ]
      : []),
  ];
}

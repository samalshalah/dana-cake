"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Sparkles, Tag } from "lucide-react";
import { useCart } from "./CartContext";
import { useSettings } from "./SettingsProvider";
import {
  isProductLogoFallback,
  isStorageImageUrl,
  productImageFitClass,
  productImageUrl,
} from "@/lib/images";
import { isDealActive } from "@/lib/deal-schedule";
import { isStaleGeneratedSeoCopy, seoTitleCase } from "@/lib/seo-generator";
import { DEFAULTS } from "@/lib/defaults";
import {
  getUnitPrice,
  isQuoteOnlyProduct,
  toBakeryProduct,
} from "@/lib/bakery-product";
import { resolveShopConfig } from "@/lib/shop-config";
import { toast } from "sonner";
import type { Product } from "@/lib/data";
import type { DealRule } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  priority?: boolean;
  showDescription?: boolean;
}

function getUpsellDeal(
  product: Product,
  deals: DealRule[],
  cartQty: number,
  cartTotal: number
): { label: string; color: string } | null {
  const today = new Date().getDay();
  const newTotal = cartTotal + getUnitPrice(product);

  for (const deal of deals) {
    if (!isDealActive(deal)) continue;
    if (deal.type === "site_wide") {
      const val =
        deal.discountType === "percent"
          ? `${deal.discountValue}% off everything`
          : `$${deal.discountValue} off`;
      return {
        label: `${val} active now`,
        color: "bg-accent text-accent-foreground",
      };
    }
    if (deal.type === "day_of_week" && deal.days?.includes(today)) {
      return { label: deal.name, color: "bg-rose-600 text-white" };
    }
    if (deal.type === "spend_threshold" && deal.threshold) {
      if (newTotal >= deal.threshold) {
        return {
          label: `Adding this unlocks ${deal.discountValue}% off`,
          color: "bg-emerald-600 text-white",
        };
      }
      const remaining = deal.threshold - cartTotal;
      if (remaining > 0 && remaining <= deal.threshold * 0.6) {
        return {
          label: `Spend $${remaining} more to get ${deal.discountValue}% off`,
          color: "bg-blue-600 text-white",
        };
      }
    }
    if (deal.type === "bogo" && deal.buyQty) {
      if (cartQty >= deal.buyQty) {
        return {
          label: `Buy ${deal.buyQty} Get ${deal.getQty ?? 1} Free`,
          color: "bg-orange-500 text-white",
        };
      }
      if (cartQty === deal.buyQty - 1) {
        return {
          label: "Add 1 more to get 1 free",
          color: "bg-orange-500 text-white",
        };
      }
    }
    if (deal.type === "quantity_break" && deal.minQty) {
      if (cartQty + 1 >= deal.minQty) {
        return {
          label: `Buy ${deal.minQty}+ and save ${deal.discountValue}%`,
          color: "bg-teal-600 text-white",
        };
      }
    }
  }
  return null;
}

function hasBadgeValue(value: string | null | undefined): value is string {
  const v = value?.trim();
  return Boolean(v) && v !== "-" && v !== "\u2014";
}

function servingsBadgeLabel(value: string): string {
  return /serves?|servings?|dozen|pieces?|count|ct/i.test(value)
    ? value
    : `Serves ${value}`;
}

export function ProductCard({
  product,
  index = 0,
  priority = false,
  showDescription = true,
}: ProductCardProps) {
  const { addItem, items, totalPrice } = useCart();
  const settings = useSettings();
  const shopConfig = resolveShopConfig(settings);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const badgePosition = shopConfig.card.badgePosition;
  const showCategory = shopConfig.card.showCategory;
  const showSaleBadge = shopConfig.card.showSaleBadge;
  const showDealBanner = shopConfig.card.showDealBanner;
  const showImageGradient = shopConfig.card.imageGradient;

  const CARD_SHAPE: Record<string, string> = {
    sharp: "rounded-lg",
    rounded: "rounded-lg",
    extra: "rounded-xl",
    pill: "rounded-[2rem]",
  };
  const cardShape = CARD_SHAPE[shopConfig.card.shape] ?? "rounded-lg";

  const imageUrl = productImageUrl(product);
  const logoFallback = isProductLogoFallback(product);
  const displayName = seoTitleCase(product.name);
  const bakeryProduct = toBakeryProduct(product);
  const unitPrice = getUnitPrice(product);
  const quoteOnly = isQuoteOnlyProduct(bakeryProduct);
  const quoteHref = /wedding/i.test(bakeryProduct.productType)
    ? `/wedding-inquiry?product=${product.id}`
    : `/custom-cake-inquiry?product=${product.id}`;
  const city = settings.location?.city || settings.seo?.city || DEFAULTS.city;
  const storeName = settings.store?.name || DEFAULTS.storeName;
  const cardDescription = isStaleGeneratedSeoCopy(product.description)
    ? `Explore ${displayName} at ${storeName} in ${city}. View product type, occasion, serving details, price, and availability from the bakery menu.`
    : product.description;
  const flavorSummary = bakeryProduct.flavorOptions.slice(0, 2).join(", ");
  const fillingSummary = bakeryProduct.fillingOptions.slice(0, 2).join(", ");
  const allergenSummary =
    bakeryProduct.allergens.slice(0, 2).join(", ") || bakeryProduct.dietaryInfo;

  const occasionColor =
    /wedding/i.test(bakeryProduct.occasion)
      ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
      : /birthday|party/i.test(bakeryProduct.occasion)
      ? "bg-sky-500/20 text-sky-300 border-sky-500/30"
      : "bg-amber-500/20 text-amber-300 border-amber-500/30";

  const occasionColorSmall =
    /wedding/i.test(bakeryProduct.occasion)
      ? "bg-rose-50 text-rose-700 border-rose-200"
      : /birthday|party/i.test(bakeryProduct.occasion)
      ? "bg-sky-50 text-sky-700 border-sky-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  const cartQty = mounted ? items.reduce((s, i) => s + i.quantity, 0) : 0;
  const enabledDeals = mounted
    ? (settings.deal_rules ?? []).filter((d) => isDealActive(d))
    : [];
  const upsellDeal = mounted
    ? getUpsellDeal(product, enabledDeals, cartQty, totalPrice)
    : null;
  const hasSale = product.salePrice != null && product.salePrice < product.price;
  const savings = hasSale ? product.price - unitPrice : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (quoteOnly) {
      window.location.assign(quoteHref);
      return;
    }

    addItem({
      productId: product.id,
      name: displayName,
      price: getUnitPrice(product),
      imageUrl: product.imageUrl,
      imageType: product.imageType,
      brandLogoUrl: product.brandLogoUrl ?? null,
    });
    toast.success("Added to bag", { description: displayName });
  };

  const showOccasionBadge = shopConfig.card.showOccasionBadge;
  const showServingsBadgeSetting = shopConfig.card.showServingsBadge;
  const servings = hasBadgeValue(bakeryProduct.servingsLabel)
    ? bakeryProduct.servingsLabel
    : "";
  const showServingsBadge = showServingsBadgeSetting && Boolean(servings);
  const servingsLabel = servings ? servingsBadgeLabel(servings) : "";
  const detailRows = [
    { label: "Occasion", value: bakeryProduct.occasion },
    { label: "Design", value: bakeryProduct.designStyle },
    { label: "Servings", value: servingsLabel },
    { label: "Lead time", value: bakeryProduct.leadTimeLabel },
    { label: "Flavors", value: flavorSummary },
    { label: "Fillings", value: fillingSummary },
    { label: "Allergens", value: allergenSummary },
  ].filter((item) => hasBadgeValue(item.value));

  const imageBadges =
    badgePosition === "image" &&
    (showOccasionBadge || showServingsBadge) && (
      <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col gap-1.5">
        {showOccasionBadge && bakeryProduct.occasion && (
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${occasionColor}`}
          >
            {bakeryProduct.occasion}
          </span>
        )}
        {showServingsBadge && servings && (
          <span className="inline-flex w-max items-center gap-1 rounded-full border border-border bg-black/70 px-2.5 py-1 text-[11px] font-bold text-foreground backdrop-blur-md">
            <Sparkles className="w-3 h-3" /> {servingsLabel}
          </span>
        )}
      </div>
    );

  const belowBadges =
    badgePosition === "below" &&
    (showOccasionBadge || showServingsBadge) && (
      <div className="flex flex-wrap items-center gap-1.5 px-4 pb-3">
        {showOccasionBadge && bakeryProduct.occasion && (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${occasionColorSmall}`}
          >
            {bakeryProduct.occasion}
          </span>
        )}
        {showServingsBadge && servings && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
            <Sparkles className="w-2.5 h-2.5" /> {servingsLabel}
          </span>
        )}
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.24) }}
      className={`group flex flex-col bg-card ${cardShape} overflow-hidden border border-border/60 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5`}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div
          className={`relative aspect-[4/3] overflow-hidden ${
            logoFallback ? "bg-white" : "bg-background/50"
          }`}
        >
          {showImageGradient && !logoFallback && (
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
          )}
          <Image
            src={imageUrl}
            alt={displayName}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized={isStorageImageUrl(imageUrl)}
            className={`${productImageFitClass(product)} transition-transform duration-500 ease-out group-hover:scale-105`}
            priority={priority}
            loading={priority ? undefined : "lazy"}
          />
          {imageBadges}
          {showSaleBadge && savings > 0 && (
            <span className="absolute right-3 top-3 z-20 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground shadow-lg">
              Save ${savings}
            </span>
          )}
        </div>

        <div className="px-4 pt-4">
          {showCategory && (
            <div className="mb-2 text-[11px] font-bold uppercase tracking-widest text-accent">
              {bakeryProduct.productType}
            </div>
          )}
          <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
            {displayName}
          </h3>
          {showDescription && (
            <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {cardDescription}
            </p>
          )}
          {detailRows.length > 0 && (
            <dl className="mb-4 grid gap-1.5 text-xs text-muted-foreground">
              {detailRows.slice(0, 5).map((item) => (
                <div key={item.label} className="grid grid-cols-[68px_1fr] gap-2">
                  <dt className="font-semibold text-foreground/70">{item.label}</dt>
                  <dd className="line-clamp-1">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Link>

      {belowBadges}

      {showDealBanner && upsellDeal && !quoteOnly && (
        <div
          className={`mx-4 mb-3 flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${upsellDeal.color}`}
        >
          <Tag className="w-3 h-3 shrink-0" />
          {upsellDeal.label}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between border-t border-border/50 px-4 pb-4 pt-4">
        <div className="flex flex-col">
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
            {quoteOnly ? "Starting at" : "Price"}
          </span>
          {showSaleBadge && hasSale ? (
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-accent">${unitPrice}</span>
              <span className="text-sm text-foreground/40 line-through">
                ${product.price}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-foreground">${unitPrice}</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:bg-accent hover:text-accent-foreground"
          aria-label={
            quoteOnly
              ? `Request a quote for ${displayName}`
              : `Add ${displayName} to bag`
          }
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
}

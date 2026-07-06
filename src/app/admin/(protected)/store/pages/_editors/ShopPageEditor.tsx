"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { saveSettingSlice } from "@/lib/admin-settings-client";
import {
  resolveShopConfig,
  toPersistedShopConfig,
  type ResolvedShopConfig,
} from "@/lib/shop-config";
import { Field, Input, Textarea, Checkbox, Select } from "@/components/AdminFormControls";

export function ShopPageEditor({ settings }: { settings: SiteSettings }) {
  const initial = resolveShopConfig(settings);
  const [cfg, setCfg] = useState<ResolvedShopConfig>(() => initial);

  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (patch: Partial<ResolvedShopConfig>) =>
    setCfg((c) => ({ ...c, ...patch }));

  const onSave = () => {
    setError(null);
    setSaved(false);
    startTransition(async () => {
      try {
        await saveSettingSlice("shop_config", toPersistedShopConfig(cfg));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  };

  return (
    <div className="space-y-5">
      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-zinc-200">Header copy</h3>
        <Field label="H1 (page heading)">
          <Input
            value={cfg.h1}
            onChange={(e) => update({ h1: e.target.value })}
            placeholder="Our Menu"
          />
        </Field>
        <Field label="Subtitle (small text under H1)">
          <Textarea
            rows={2}
            value={cfg.subtitle}
            onChange={(e) => update({ subtitle: e.target.value })}
            placeholder="Curated products, simple ordering, local pickup."
          />
        </Field>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-zinc-200">Layout</h3>
        <Field
          label="Filter layout"
          hint="Responsive: sidebar on desktop, drawer on mobile (recommended). Top-bar: dropdowns above the grid. Sidebar: always-visible sidebar."
        >
          <Select
            value={cfg.layout}
            onChange={(e) =>
              update({ layout: e.target.value as ResolvedShopConfig["layout"] })
            }
          >
            <option value="responsive">Responsive (sidebar desktop, drawer mobile)</option>
            <option value="sidebar">Sidebar (always visible)</option>
            <option value="topbar">Top-bar (dropdowns above grid)</option>
          </Select>
        </Field>

        <div className="pt-3 border-t border-zinc-800">
          <p className="text-sm font-medium text-zinc-300 mb-2">
            Sidebar / filter sections
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Checkbox
              label="Category filter"
              checked={cfg.sidebar.showCategory}
              onChange={(e) =>
                update({
                  sidebar: { ...cfg.sidebar, showCategory: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Occasion filter"
              checked={cfg.sidebar.showOccasion}
              onChange={(e) =>
                update({
                  sidebar: { ...cfg.sidebar, showOccasion: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Design tag filter"
              checked={cfg.sidebar.showDesignTags}
              onChange={(e) =>
                update({
                  sidebar: { ...cfg.sidebar, showDesignTags: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Collection filter"
              checked={cfg.sidebar.showCollection}
              onChange={(e) =>
                update({
                  sidebar: { ...cfg.sidebar, showCollection: e.target.checked },
                })
              }
            />
            <Checkbox
              label="Price range slider"
              checked={cfg.sidebar.showPrice}
              onChange={(e) =>
                update({
                  sidebar: { ...cfg.sidebar, showPrice: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Availability toggle"
              checked={cfg.sidebar.showInStockToggle}
              onChange={(e) =>
                update({
                  sidebar: {
                    ...cfg.sidebar,
                    showInStockToggle: e.target.checked,
                  },
                })
              }
            />
            <Checkbox
              label="Search box"
              checked={cfg.showSearchBox}
              onChange={(e) => update({ showSearchBox: e.target.checked })}
            />
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-zinc-200">Product cards</h3>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Cards per row (desktop)">
            <Select
              value={String(cfg.card.desktopColumns)}
              onChange={(e) =>
                update({
                  card: {
                    ...cfg.card,
                    desktopColumns: parseInt(e.target.value, 10) as 2 | 3 | 4 | 5,
                  },
                })
              }
            >
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </Select>
          </Field>
          <Field label="Cards per row (mobile)">
            <Select
              value={String(cfg.card.mobileColumns)}
              onChange={(e) =>
                update({
                  card: {
                    ...cfg.card,
                    mobileColumns: parseInt(e.target.value, 10) as 1 | 2,
                  },
                })
              }
            >
              <option value="1">1</option>
              <option value="2">2</option>
            </Select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Card shape">
            <Select
              value={cfg.card.shape}
              onChange={(e) =>
                update({
                  card: {
                    ...cfg.card,
                    shape: e.target.value as ResolvedShopConfig["card"]["shape"],
                  },
                })
              }
            >
              <option value="sharp">Sharp (small radius)</option>
              <option value="rounded">Rounded</option>
              <option value="extra">Extra rounded</option>
              <option value="pill">Pill</option>
            </Select>
          </Field>
          <Field label="Badge position">
            <Select
              value={cfg.card.badgePosition}
              onChange={(e) =>
                update({
                  card: {
                    ...cfg.card,
                    badgePosition: e.target
                      .value as ResolvedShopConfig["card"]["badgePosition"],
                  },
                })
              }
            >
              <option value="image">On the image</option>
              <option value="below">Below the name</option>
              <option value="hidden">Hidden</option>
            </Select>
          </Field>
        </div>
        <div className="pt-3 border-t border-zinc-800">
          <p className="text-sm font-medium text-zinc-300 mb-2">
            Card visibility
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Checkbox
              label="Category label"
              checked={cfg.card.showCategory}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, showCategory: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Occasion badge"
              checked={cfg.card.showOccasionBadge}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, showOccasionBadge: e.target.checked },
                })
              }
            />
            <Checkbox
            label="Servings badge"
              checked={cfg.card.showServingsBadge}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, showServingsBadge: e.target.checked },
                })
              }
            />
            <Checkbox
              label="Sale badge (when on sale)"
              checked={cfg.card.showSaleBadge}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, showSaleBadge: e.target.checked },
                })
              }
            />
            <Checkbox
              label="Deal banner (upsell)"
              checked={cfg.card.showDealBanner}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, showDealBanner: e.target.checked },
                })
              }
            />
            <Checkbox
              label="Product image dark overlay"
              checked={cfg.card.imageGradient}
              onChange={(e) =>
                update({
                  card: { ...cfg.card, imageGradient: e.target.checked },
                })
              }
            />
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-zinc-200">Pagination &amp; results</h3>
        <Field label="Products per page">
          <Select
            value={String(cfg.pageSize)}
            onChange={(e) =>
              update({
                pageSize: parseInt(e.target.value, 10) as 24 | 48 | 96 | 0,
              })
            }
          >
            <option value="24">24 per page</option>
            <option value="48">48 per page</option>
            <option value="96">96 per page</option>
            <option value="0">Show all (no pagination)</option>
          </Select>
        </Field>
        <Checkbox
          label="Show out-of-stock products"
          checked={cfg.showOutOfStock}
          onChange={(e) => update({ showOutOfStock: e.target.checked })}
        />
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-zinc-200">Sort options</h3>
        <p className="text-xs text-zinc-500">
          Pick which sort options appear in the dropdown.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Checkbox
            label="Featured first"
            checked={cfg.sortOptions.featured}
            onChange={(e) =>
              update({
                sortOptions: {
                  ...cfg.sortOptions,
                  featured: e.target.checked,
                },
              })
            }
          />
          <Checkbox
            label="Price: low to high"
            checked={cfg.sortOptions.price_asc}
            onChange={(e) =>
              update({
                sortOptions: {
                  ...cfg.sortOptions,
                  price_asc: e.target.checked,
                },
              })
            }
          />
          <Checkbox
            label="Price: high to low"
            checked={cfg.sortOptions.price_desc}
            onChange={(e) =>
              update({
                sortOptions: {
                  ...cfg.sortOptions,
                  price_desc: e.target.checked,
                },
              })
            }
          />
          <Checkbox
            label="Name: A to Z"
            checked={cfg.sortOptions.name_asc}
            onChange={(e) =>
              update({
                sortOptions: {
                  ...cfg.sortOptions,
                  name_asc: e.target.checked,
                },
              })
            }
          />
          <Checkbox
            label="Name: Z to A"
            checked={cfg.sortOptions.name_desc}
            onChange={(e) =>
              update({
                sortOptions: {
                  ...cfg.sortOptions,
                  name_desc: e.target.checked,
                },
              })
            }
          />
        </div>
        <Field label="Default sort">
          <Select
            value={cfg.defaultSort}
            onChange={(e) =>
              update({
                defaultSort: e.target.value as ResolvedShopConfig["defaultSort"],
              })
            }
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="name_asc">Name: A to Z</option>
            <option value="name_desc">Name: Z to A</option>
          </Select>
        </Field>
      </section>

      <SaveBar pending={pending} saved={saved} error={error} onSave={onSave} />
    </div>
  );
}

function SaveBar({
  pending,
  saved,
  error,
  onSave,
}: {
  pending: boolean;
  saved: boolean;
  error: string | null;
  onSave: () => void;
}) {
  return (
    <div className="flex items-center gap-3 sticky bottom-0 bg-zinc-950/95 backdrop-blur border-t border-zinc-800 -mx-6 -mb-6 px-6 py-4 mt-6">
      <button
        type="button"
        onClick={onSave}
        disabled={pending}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg disabled:opacity-60"
      >
        {pending && <Loader2 className="w-4 h-4 animate-spin" />}
        Save changes
      </button>
      {saved && <span className="text-sm text-emerald-400">Saved</span>}
      {error && <span className="text-sm text-red-400">{error}</span>}
    </div>
  );
}

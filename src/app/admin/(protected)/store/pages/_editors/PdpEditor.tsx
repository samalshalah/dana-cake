"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { saveSettingSlice } from "@/lib/admin-settings-client";
import {
  resolvePdpConfig,
  toPersistedPdpConfig,
  type ResolvedPdpConfig,
} from "@/lib/shop-config";
import { Field, Checkbox, Select } from "@/components/AdminFormControls";

export function PdpEditor({ settings }: { settings: SiteSettings }) {
  const initial = resolvePdpConfig(settings);
  const [cfg, setCfg] = useState<ResolvedPdpConfig>(() => ({
    showSpecs: initial.showSpecs,
    showOccasionTags: initial.showOccasionTags,
    showDesignElements: initial.showDesignElements,
    showFlavors: initial.showFlavors,
    showTrustBadges: initial.showTrustBadges,
    showRelated: initial.showRelated,
    relatedCount: initial.relatedCount,
    relatedSource: initial.relatedSource,
    showBreadcrumb: initial.showBreadcrumb,
    imageGalleryStyle: initial.imageGalleryStyle,
  }));

  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (patch: Partial<ResolvedPdpConfig>) =>
    setCfg((c) => ({ ...c, ...patch }));

  const onSave = () => {
    setError(null);
    setSaved(false);
    startTransition(async () => {
      try {
        await saveSettingSlice("pdp_config", toPersistedPdpConfig(cfg));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  };

  return (
    <div className="space-y-5">
      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
        <h3 className="font-semibold text-zinc-200">Page sections</h3>
        <p className="text-xs text-zinc-500 mb-2">
          Toggle which information sections appear on each product&rsquo;s
          detail page. Sections are hidden automatically if a product has no
          data for them.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Checkbox
            label="Breadcrumb (Home / Shop / Product)"
            checked={cfg.showBreadcrumb}
            onChange={(e) => update({ showBreadcrumb: e.target.checked })}
          />
          <Checkbox
            label="Details panel (servings, dietary info, lead time)"
            checked={cfg.showSpecs}
            onChange={(e) => update({ showSpecs: e.target.checked })}
          />
          <Checkbox
            label="Occasion tag pills"
            checked={cfg.showOccasionTags}
            onChange={(e) => update({ showOccasionTags: e.target.checked })}
          />
          <Checkbox
            label="Design element pills"
            checked={cfg.showDesignElements}
            onChange={(e) => update({ showDesignElements: e.target.checked })}
          />
          <Checkbox
            label="Flavor and filling pills"
            checked={cfg.showFlavors}
            onChange={(e) => update({ showFlavors: e.target.checked })}
          />
          <Checkbox
            label="Trust badges (design / date / pickup)"
            checked={cfg.showTrustBadges}
            onChange={(e) => update({ showTrustBadges: e.target.checked })}
          />
        </div>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
        <h3 className="font-semibold text-zinc-200">Related products</h3>
        <Checkbox
          label="Show related products section"
          checked={cfg.showRelated}
          onChange={(e) => update({ showRelated: e.target.checked })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Field label="How many to show">
            <Select
              value={String(cfg.relatedCount)}
              onChange={(e) =>
                update({
                  relatedCount: parseInt(e.target.value, 10),
                })
              }
            >
              <option value="3">3 products</option>
              <option value="4">4 products</option>
              <option value="6">6 products</option>
              <option value="8">8 products</option>
            </Select>
          </Field>
          <Field label="Selection algorithm">
            <Select
              value={cfg.relatedSource}
              onChange={(e) =>
                update({
                  relatedSource: e.target
                    .value as ResolvedPdpConfig["relatedSource"],
                })
              }
            >
              <option value="same_category">Same category</option>
              <option value="same_occasion">Same occasion</option>
              <option value="featured">Featured products</option>
              <option value="newest">Newest products</option>
            </Select>
          </Field>
        </div>
        <p className="text-xs text-zinc-500">
          In all cases, featured products are shown first within the matched
          pool.
        </p>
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

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Loader2, Sparkles } from "lucide-react";
import {
  upsertProduct,
  previewSeoDescription,
  type ProductInput,
} from "@/lib/admin-mutations-client";
import type { Product, Category, Brand } from "@/lib/data";
import { toBakeryProduct } from "@/lib/bakery-product";
import { AdminImageUploader } from "@/components/AdminImageUploader";
import { Field, Input, Textarea, Select, Checkbox } from "@/components/AdminFormControls";

interface Props {
  categories: Category[];
  brands: Brand[];
  product?: Product;
}

type FormShape = {
  name: string;
  productType: string;
  brandId: string;
  occasion: string;
  servingsLabel: string;
  allergens: string;
  price: string;
  salePrice: string;
  description: string;
  imageType: string;
  imageUrl: string;
  occasionTags: string;
  designElements: string;
  flavorOptions: string;
  fillingOptions: string;
  leadTimeLabel: string;
  sku: string;
  quantity: string;
  lowStockThreshold: string;
  featured: boolean;
  inStock: boolean;
};

function strList(s: string): string {
  // Convert comma-separated values to the JSON array string used in storage.
  const arr = s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  return JSON.stringify(arr);
}

export function ProductForm({ categories, brands, product }: Props) {
  const router = useRouter();
  const bakeryProduct = product ? toBakeryProduct(product) : null;
  const [pending, startTransition] = useTransition();
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? "");
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<FormShape>({
    defaultValues: {
      name: product?.name ?? "",
      productType: product?.category ?? categories[0]?.name ?? "Cakes",
      brandId: product?.brandId?.toString() ?? "",
      occasion: bakeryProduct?.occasion ?? "Birthday",
      servingsLabel: bakeryProduct?.servingsLabel ?? "",
      allergens: bakeryProduct?.allergens.join(", ") || bakeryProduct?.dietaryInfo || "",
      price: product?.price?.toString() ?? "",
      salePrice: product?.salePrice?.toString() ?? "",
      description: product?.description ?? "",
      imageType: product?.imageType ?? "cake",
      imageUrl: product?.imageUrl ?? "",
      occasionTags: bakeryProduct?.occasionTags.join(", ") ?? "",
      designElements: bakeryProduct?.designElements.join(", ") ?? "",
      flavorOptions: bakeryProduct?.flavorOptions.join(", ") ?? "",
      fillingOptions: bakeryProduct?.fillingOptions.join(", ") ?? "",
      leadTimeLabel: bakeryProduct?.leadTimeLabel ?? "",
      sku: product?.sku ?? "",
      quantity: product?.quantity?.toString() ?? "",
      lowStockThreshold: product?.lowStockThreshold?.toString() ?? "5",
      featured: product?.featured ?? false,
      inStock: product?.inStock ?? true,
    },
  });

  const onSubmit = (values: FormShape) => {
    setError(null);
    const input: ProductInput = {
      ...(product?.id ? { id: product.id } : {}),
      name: values.name.trim(),
      productType: values.productType,
      brandId: values.brandId ? parseInt(values.brandId, 10) : null,
      occasion: values.occasion,
      servingsLabel: values.servingsLabel,
      allergens: strList(values.allergens),
      price: parseInt(values.price, 10),
      salePrice: values.salePrice ? parseInt(values.salePrice, 10) : null,
      description: values.description.trim(),
      imageType: values.imageType || "cake",
      imageUrl: imageUrl || null,
      occasionTags: strList(values.occasionTags),
      designElements: strList(values.designElements),
      flavorOptions: strList(values.flavorOptions),
      fillingOptions: strList(values.fillingOptions),
      leadTimeLabel: values.leadTimeLabel,
      sku: values.sku || null,
      quantity: values.quantity ? parseInt(values.quantity, 10) : null,
      lowStockThreshold: values.lowStockThreshold
        ? parseInt(values.lowStockThreshold, 10)
        : 5,
      featured: !!values.featured,
      inStock: !!values.inStock,
    };
    startTransition(async () => {
      try {
        await upsertProduct(input);
        router.push("/admin/products");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  };

  const [generating, setGenerating] = useState(false);
  const handleGenerateDescription = async () => {
    const v = getValues();
    if (!v.name.trim()) {
      setError("Enter a name first");
      return;
    }
    const brandName =
      v.brandId
        ? brands.find((b) => b.id === parseInt(v.brandId, 10))?.name
        : undefined;
    setGenerating(true);
    try {
      const text = await previewSeoDescription({
        name: v.name,
        category: v.productType,
        occasion: v.occasion,
        servings: v.servingsLabel,
        dietaryInfo: v.allergens,
        brand: brandName,
      });
      setValue("description", text, { shouldDirty: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generate failed");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">
      {error && (
        <div className="bg-red-950/40 border border-red-900 text-red-300 rounded-lg p-3 text-sm">
          {error}
        </div>
      )}

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-200">Basics</h2>
        <Field label="Name" error={errors.name?.message}>
          <Input {...register("name", { required: "Name is required" })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Category">
            <Select {...register("productType")}>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
              {categories.length === 0 && <option value="Cakes">Cakes</option>}
            </Select>
          </Field>
          <Field label="Collection / occasion (optional)">
            <Select {...register("brandId")}>
              <option value="">— none —</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Occasion">
          <Select {...register("occasion")}>
            {["Birthday", "Wedding", "Baby Shower", "Graduation", "Holiday", "Everyday"].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Description">
          <div>
            <Textarea rows={4} {...register("description", { required: true })} />
            <button
              type="button"
              onClick={handleGenerateDescription}
              disabled={generating}
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-zinc-700 hover:border-amber-600 hover:bg-amber-950/20 text-zinc-300 hover:text-amber-400 rounded-lg transition-colors disabled:opacity-50"
            >
              {generating ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Sparkles className="w-3 h-3" />
              )}
              Generate from product details
            </button>
          </div>
        </Field>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-200">Pricing & Availability</h2>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Starting/base price ($)" error={errors.price?.message}>
            <Input
              type="number"
              min={0}
              {...register("price", {
                required: "Required",
                valueAsNumber: false,
              })}
            />
          </Field>
          <Field label="Sale price ($, optional)">
            <Input type="number" min={0} {...register("salePrice")} />
          </Field>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Available quantity">
            <Input type="number" min={0} {...register("quantity")} />
          </Field>
          <Field label="Low stock threshold">
            <Input type="number" min={0} {...register("lowStockThreshold")} />
          </Field>
          <Field label="SKU">
            <Input {...register("sku")} />
          </Field>
        </div>
        <div className="flex items-center gap-6">
          <Checkbox label="In stock" {...register("inStock")} />
          <Checkbox label="Featured" {...register("featured")} />
        </div>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-200">Bakery Details</h2>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Servings / size">
            <Input {...register("servingsLabel")} placeholder="e.g. Serves 12-16" />
          </Field>
          <Field label="Allergens / dietary info">
            <Input {...register("allergens")} placeholder="Contains wheat, dairy, eggs" />
          </Field>
        </div>
        <Field label="Occasion tags (comma-separated)">
          <Input
            {...register("occasionTags")}
            placeholder="Birthday, Elegant, Dessert Table"
          />
        </Field>
        <Field label="Design elements (comma-separated)">
          <Input {...register("designElements")} placeholder="Buttercream, Florals, Gold leaf" />
        </Field>
        <Field label="Flavors (comma-separated)">
          <Input {...register("flavorOptions")} placeholder="Vanilla bean, Chocolate" />
        </Field>
        <Field label="Fillings (comma-separated)">
          <Input {...register("fillingOptions")} placeholder="Raspberry, Lemon curd, Ganache" />
        </Field>
        <Field label="Lead time / serving notes">
          <Input {...register("leadTimeLabel")} />
        </Field>
      </section>

      <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
        <h2 className="font-semibold text-zinc-200">Image</h2>
        <input type="hidden" {...register("imageType")} />
        <Field
          label="Product image"
          hint="Leave blank to show the product brand logo. Upload a product photo later to override it."
        >
          <AdminImageUploader value={imageUrl} onChange={setImageUrl} />
        </Field>
      </section>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-60"
        >
          {pending && <Loader2 className="w-4 h-4 animate-spin" />}
          {product ? "Save changes" : "Create product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 border border-zinc-700 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

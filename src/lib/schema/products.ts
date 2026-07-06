import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { z } from "zod";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  productType: text("category").notNull(),
  brandId: integer("brand_id"),
  occasion: text("strain").notNull(),
  servingsLabel: text("thc").notNull(),
  allergens: text("cbd").notNull().default("[]"),
  price: integer("price").notNull(),
  salePrice: integer("sale_price"),
  imageType: text("image_type").notNull().default("cake"),
  imageUrl: text("image_url"),
  description: text("description").notNull(),
  occasionTags: text("effects").notNull().default("[]"),
  designElements: text("terpenes").notNull().default("[]"),
  flavorOptions: text("flavors").notNull().default("[]"),
  leadTimeLabel: text("weight").notNull().default(""),
  featured: boolean("featured").notNull().default(false),
  inStock: boolean("in_stock").notNull().default(true),
  sku: text("sku"),
  quantity: integer("quantity"),
  lowStockThreshold: integer("low_stock_threshold").default(5),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  archivedAt: timestamp("archived_at", { withTimezone: true }),
});

export const insertProductSchema = z.object({
  name: z.string(),
  productType: z.string(),
  brandId: z.number().int().nullable().optional(),
  occasion: z.string(),
  servingsLabel: z.string(),
  allergens: z.string().optional(),
  price: z.number().int(),
  salePrice: z.number().int().nullable().optional(),
  imageType: z.string().optional(),
  imageUrl: z.string().nullable().optional(),
  description: z.string(),
  occasionTags: z.string().optional(),
  designElements: z.string().optional(),
  flavorOptions: z.string().optional(),
  leadTimeLabel: z.string().optional(),
  featured: z.boolean().optional(),
  inStock: z.boolean().optional(),
  sku: z.string().nullable().optional(),
  quantity: z.number().int().nullable().optional(),
  lowStockThreshold: z.number().int().nullable().optional(),
  archivedAt: z.date().nullable().optional(),
});
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;

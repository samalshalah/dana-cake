import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { z } from "zod";
import { INQUIRY_STATUSES } from "@/lib/inquiry-status";

export const cakeInquiriesTable = pgTable("cake_inquiries", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  eventDate: text("event_date").notNull(),
  eventType: text("event_type").notNull(),
  guestCount: integer("guest_count"),
  productType: text("product_type").notNull(),
  designStyle: text("design_style").notNull().default(""),
  cakeFlavor: text("cake_flavor").notNull().default(""),
  filling: text("filling").notNull().default(""),
  budget: text("budget").notNull().default(""),
  pickupOrDelivery: text("pickup_or_delivery").notNull().default("pickup"),
  venueAddress: text("venue_address").notNull().default(""),
  inspirationImageUrls: text("inspiration_image_urls").notNull().default("[]"),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertCakeInquirySchema = z.object({
  customerName: z.string(),
  customerEmail: z.string().email(),
  customerPhone: z.string(),
  eventDate: z.string(),
  eventType: z.string(),
  guestCount: z.number().int().nullable().optional(),
  productType: z.string(),
  designStyle: z.string().optional(),
  cakeFlavor: z.string().optional(),
  filling: z.string().optional(),
  budget: z.string().optional(),
  pickupOrDelivery: z.string().optional(),
  venueAddress: z.string().optional(),
  inspirationImageUrls: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(INQUIRY_STATUSES).optional(),
});
export type InsertCakeInquiry = z.infer<typeof insertCakeInquirySchema>;
export type CakeInquiry = typeof cakeInquiriesTable.$inferSelect;

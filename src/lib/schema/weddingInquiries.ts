import { boolean, pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { z } from "zod";
import { INQUIRY_STATUSES } from "@/lib/inquiry-status";

export const weddingInquiriesTable = pgTable("wedding_inquiries", {
  id: serial("id").primaryKey(),
  partner1Name: text("partner1_name").notNull(),
  partner2Name: text("partner2_name").notNull().default(""),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  weddingDate: text("wedding_date").notNull(),
  venueName: text("venue_name").notNull().default(""),
  venueAddress: text("venue_address").notNull().default(""),
  guestCount: integer("guest_count"),
  desiredDesserts: text("desired_desserts").notNull().default(""),
  tastingRequested: boolean("tasting_requested").notNull().default(false),
  inspirationImageUrls: text("inspiration_image_urls").notNull().default("[]"),
  notes: text("notes").notNull().default(""),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertWeddingInquirySchema = z.object({
  partner1Name: z.string(),
  partner2Name: z.string().optional(),
  email: z.string().email(),
  phone: z.string(),
  weddingDate: z.string(),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  guestCount: z.number().int().nullable().optional(),
  desiredDesserts: z.string().optional(),
  tastingRequested: z.boolean().optional(),
  inspirationImageUrls: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(INQUIRY_STATUSES).optional(),
});
export type InsertWeddingInquiry = z.infer<typeof insertWeddingInquirySchema>;
export type WeddingInquiry = typeof weddingInquiriesTable.$inferSelect;

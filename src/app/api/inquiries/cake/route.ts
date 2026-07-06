import { NextResponse } from "next/server";
import { z } from "zod";
import { db, cakeInquiriesTable } from "@/lib/db";

const Body = z.object({
  customerName: z.string().min(2),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(7),
  eventDate: z.string().min(1),
  eventType: z.string().min(1),
  guestCount: z.coerce.number().int().positive().optional(),
  productType: z.string().min(1),
  designStyle: z.string().optional(),
  cakeFlavor: z.string().optional(),
  filling: z.string().optional(),
  budget: z.string().optional(),
  pickupOrDelivery: z.string().optional(),
  venueAddress: z.string().optional(),
  inspirationImageUrls: z.array(z.string()).optional(),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request: " + parsed.error.issues[0]?.message },
      { status: 400 }
    );
  }

  try {
    const data = parsed.data;
    const [inquiry] = await db
      .insert(cakeInquiriesTable)
      .values({
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        eventDate: data.eventDate,
        eventType: data.eventType,
        guestCount: data.guestCount ?? null,
        productType: data.productType,
        designStyle: data.designStyle ?? "",
        cakeFlavor: data.cakeFlavor ?? "",
        filling: data.filling ?? "",
        budget: data.budget ?? "",
        pickupOrDelivery: data.pickupOrDelivery ?? "pickup",
        venueAddress: data.venueAddress ?? "",
        inspirationImageUrls: JSON.stringify(data.inspirationImageUrls ?? []),
        notes: data.notes ?? "",
        status: "new",
      })
      .returning();

    return NextResponse.json({ id: inquiry.id, status: inquiry.status }, { status: 201 });
  } catch (err) {
    console.error("[cake-inquiry] create failed:", err);
    return NextResponse.json(
      { error: "Inquiry failed. Please try again." },
      { status: 400 }
    );
  }
}

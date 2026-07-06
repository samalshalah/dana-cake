import { NextResponse } from "next/server";
import { z } from "zod";
import { db, weddingInquiriesTable } from "@/lib/db";

const Body = z.object({
  partner1Name: z.string().min(2),
  partner2Name: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(7),
  weddingDate: z.string().min(1),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  guestCount: z.coerce.number().int().positive().optional(),
  desiredDesserts: z.string().optional(),
  tastingRequested: z.coerce.boolean().optional(),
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
      .insert(weddingInquiriesTable)
      .values({
        partner1Name: data.partner1Name,
        partner2Name: data.partner2Name ?? "",
        email: data.email,
        phone: data.phone,
        weddingDate: data.weddingDate,
        venueName: data.venueName ?? "",
        venueAddress: data.venueAddress ?? "",
        guestCount: data.guestCount ?? null,
        desiredDesserts: data.desiredDesserts ?? "",
        tastingRequested: data.tastingRequested ?? false,
        inspirationImageUrls: JSON.stringify(data.inspirationImageUrls ?? []),
        notes: data.notes ?? "",
        status: "new",
      })
      .returning();

    return NextResponse.json({ id: inquiry.id, status: inquiry.status }, { status: 201 });
  } catch (err) {
    console.error("[wedding-inquiry] create failed:", err);
    return NextResponse.json(
      { error: "Inquiry failed. Please try again." },
      { status: 400 }
    );
  }
}

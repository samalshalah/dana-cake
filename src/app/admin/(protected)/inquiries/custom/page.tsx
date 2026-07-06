import { InquiryStatusSelect } from "../InquiryStatusSelect";
import { getCakeInquiries } from "@/lib/data";

export const dynamic = "force-dynamic";

function parseLinks(value: string): string[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string" && item.length > 0)
      : [];
  } catch {
    return [];
  }
}

export default async function CustomInquiriesAdminPage() {
  const inquiries = await getCakeInquiries();

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Custom Inquiries</h1>
          <p className="text-zinc-400">
            {inquiries.length} custom cake request{inquiries.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-8 text-center text-zinc-400">
          No custom cake inquiries yet.
        </div>
      ) : (
        <div className="grid gap-4">
          {inquiries.map((inquiry) => {
            const links = parseLinks(inquiry.inspirationImageUrls);
            return (
              <article
                key={inquiry.id}
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 shadow-sm"
              >
                <div className="grid gap-5 xl:grid-cols-[1fr_260px]">
                  <div className="grid gap-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-zinc-100">
                          {inquiry.customerName}
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">
                          Submitted {inquiry.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="grid gap-1 text-sm text-zinc-500 md:text-right">
                        <a className="font-medium text-zinc-300" href={`mailto:${inquiry.customerEmail}`}>
                          {inquiry.customerEmail}
                        </a>
                        <a className="font-medium text-zinc-300" href={`tel:${inquiry.customerPhone}`}>
                          {inquiry.customerPhone}
                        </a>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <Fact label="Event" value={inquiry.eventType} />
                      <Fact label="Event date" value={inquiry.eventDate} />
                      <Fact label="Guest count" value={inquiry.guestCount?.toString() || "Not provided"} />
                      <Fact label="Budget" value={inquiry.budget || "Not provided"} />
                      <Fact label="Product" value={inquiry.productType} />
                      <Fact label="Design style" value={inquiry.designStyle || "Not provided"} />
                      <Fact label="Cake flavor" value={inquiry.cakeFlavor || "Not provided"} />
                      <Fact label="Filling" value={inquiry.filling || "Not provided"} />
                      <Fact label="Fulfillment" value={inquiry.pickupOrDelivery || "Pickup"} />
                      <Fact
                        label="Venue / address"
                        value={inquiry.venueAddress || "Not provided"}
                        wide
                      />
                    </div>

                    {inquiry.notes && (
                      <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Notes
                        </p>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-300">
                          {inquiry.notes}
                        </p>
                      </div>
                    )}

                    {links.length > 0 && (
                      <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Inspiration
                        </p>
                        <div className="mt-2 grid gap-2">
                          {links.map((link) => (
                            <a
                              key={link}
                              href={link}
                              target="_blank"
                              rel="noreferrer"
                              className="truncate text-sm font-medium text-blue-400 hover:text-blue-300"
                            >
                              {link}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Workflow
                    </p>
                    <InquiryStatusSelect id={inquiry.id} kind="custom" status={inquiry.status} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Fact({
  label,
  value,
  wide,
}: {
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div className={`rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 ${wide ? "sm:col-span-2" : ""}`}>
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-zinc-200">{value}</p>
    </div>
  );
}

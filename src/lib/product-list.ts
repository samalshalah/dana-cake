export function parseProductListField(value: string | null | undefined): string[] {
  const raw = value?.trim() ?? "";
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  } catch {
    // Fall through to delimiter parsing.
  }

  return raw
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function extractVideoId(input: string): string | null {
  const value = input.trim();
  // A bare ID must look like one: plain 11-letter words such as "probability" are topics.
  if (/^[a-zA-Z0-9_-]{11}$/.test(value) && /[A-Z0-9_-]/.test(value)) return value;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const queryId = url.searchParams.get("v");
      if (queryId && /^[a-zA-Z0-9_-]{11}$/.test(queryId)) return queryId;
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") {
        const id = parts[1];
        return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

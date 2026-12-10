import { INTRO_CALL_URL } from "@/lib/site";

/**
 * The free call's open times for the next week, from Calendly (docs/DECISIONS.md, L51), so the home page's form can
 * offer a time before the visitor's details. Each time carries Calendly's own link for that slot, which opens the
 * booking window straight at its details step.
 *
 * Needs CALENDLY_TOKEN (a Calendly personal access token; server-only, never sent to the browser or logged). Without it,
 * or on any error (a rejected token, Calendly's rate limit, no matching event, no open times), it answers
 * { enabled: false } and the form works as before. Calendly's answer is cached for 5 minutes: its free plan allows
 * 50 requests a minute.
 */
export const revalidate = 300;

const API = "https://api.calendly.com";
const DAYS_AHEAD = 7;
const MAX_SLOTS = 120;

export type Slot = { start: string; url: string };
export type SlotsResponse = { enabled: false } | { enabled: true; slots: Slot[] };

const norm = (u: string) => u.trim().toLowerCase().replace(/[?#].*$/, "").replace(/\/+$/, "");

async function calendly<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`Calendly ${path.split("?")[0]} answered ${res.status}`);
  return (await res.json()) as T;
}

/** The event type behind the public booking link: its scheduling_url, or failing that its slug, under the token's user. */
async function eventTypeUri(token: string): Promise<string | null> {
  const me = await calendly<{ resource: { uri: string } }>("/users/me", token);
  const want = norm(INTRO_CALL_URL);
  const slug = want.split("/").pop() ?? "";
  let pageToken = "";
  for (let i = 0; i < 5; i++) {
    const q = new URLSearchParams({ user: me.resource.uri, count: "100", ...(pageToken ? { page_token: pageToken } : {}) });
    const page = await calendly<{ collection: { uri: string; slug?: string; scheduling_url?: string; active?: boolean }[]; pagination?: { next_page_token?: string | null } }>(
      `/event_types?${q}`,
      token,
    );
    const hit =
      page.collection.find((e) => e.scheduling_url && norm(e.scheduling_url) === want) ?? page.collection.find((e) => e.slug && e.slug.toLowerCase() === slug);
    if (hit && hit.active !== false) return hit.uri;
    pageToken = page.pagination?.next_page_token ?? "";
    if (!pageToken) break;
  }
  return null;
}

export async function GET() {
  const token = process.env.CALENDLY_TOKEN?.trim();
  if (!token) return Response.json({ enabled: false } satisfies SlotsResponse);
  try {
    const uri = await eventTypeUri(token);
    if (!uri) throw new Error("Calendly: no active event type matches the booking link");
    // From the next quarter hour (Calendly refuses a start in the past), for a week
    const start = new Date(Math.ceil((Date.now() + 5 * 60_000) / 900_000) * 900_000);
    const end = new Date(start.getTime() + DAYS_AHEAD * 86_400_000);
    const q = new URLSearchParams({ event_type: uri, start_time: start.toISOString(), end_time: end.toISOString() });
    const data = await calendly<{ collection: { status: string; start_time: string; scheduling_url: string }[] }>(`/event_type_available_times?${q}`, token);
    const slots = data.collection
      .filter((t) => t.status === "available" && t.scheduling_url.startsWith("https://calendly.com/"))
      .map((t) => ({ start: t.start_time, url: t.scheduling_url }))
      .sort((a, b) => a.start.localeCompare(b.start))
      .slice(0, MAX_SLOTS);
    if (!slots.length) return Response.json({ enabled: false } satisfies SlotsResponse);
    return Response.json({ enabled: true, slots } satisfies SlotsResponse);
  } catch (e) {
    // The message names the step and the status only, never the token
    console.warn(`/api/slots: ${e instanceof Error ? e.message : "failed"}; the form books as before`);
    return Response.json({ enabled: false } satisfies SlotsResponse);
  }
}

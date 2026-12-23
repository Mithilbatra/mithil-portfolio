import { CASE_FILES } from "@/lib/data";

export const dynamic = "force-dynamic";

const PIT_WALL = CASE_FILES.find((c) => c.slug === "pit-wall")?.links.live;
const TTL = 10 * 60 * 1000;
const FAIL_TTL = 60 * 1000; // a down server gets one try a minute, not one per visitor

// shortcut: per-instance memory cache; plenty for portfolio traffic, move to a shared cache if it ever isn't.
let cached: { until: number; body: unknown } | null = null; // body null = the last try failed

type Projection = { driver: string; team: string; prob: number };

const unreachable = () => Response.json({ error: "pit-wall unreachable" }, { status: 502 });

/** Next Grand Prix + Pit Wall's predicted podium, trimmed to what the widget shows. */
export async function GET() {
  if (cached && Date.now() < cached.until) return cached.body ? Response.json(cached.body) : unreachable();
  try {
    // Pit Wall trains a small model on a cold call (12-20s seen), then caches it for 10 minutes
    const r = await fetch(`${PIT_WALL}/api/hub`, { cache: "no-store", signal: AbortSignal.timeout(25_000) });
    if (!r.ok) throw new Error(`pit-wall ${r.status}`);
    const d = await r.json();
    const nr = d.next_race;
    const body = {
      fetchedAt: new Date().toISOString(),
      race: nr ? { event: nr.event, location: nr.location, round: nr.round, utc: nr.race_utc } : null,
      podium: ((d.forecast?.projection ?? []) as Projection[]).slice(0, 3).map(({ driver, team, prob }) => ({ driver, team, prob })),
    };
    cached = { until: Date.now() + TTL, body };
    return Response.json(body);
  } catch {
    cached = { until: Date.now() + FAIL_TTL, body: null };
    return unreachable();
  }
}

export interface Day {
  date: string;
  count: number;
}

export interface Activity {
  days: Day[];
  total: number;
}

// Cache di memori: dev server nggak fetch ulang tiap refresh
const cache = new Map<string, { at: number; data: Activity }>();
const TTL = 60 * 60 * 1000; // 1 jam

export async function getContributions(username: string): Promise<Activity | null> {
  const hit = cache.get(username);
  if (hit && Date.now() - hit.at < TTL) return hit.data;

  const url = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;

  // Coba sampai 3 kali dengan jeda yang makin lama
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = await res.json();
      const days: Day[] = json.contributions ?? [];
      const data: Activity = {
        days,
        total: json.total?.lastYear ?? days.reduce((sum, d) => sum + d.count, 0),
      };

      cache.set(username, { at: Date.now(), data });
      return data;
    } catch (err) {
      const cause = (err as { cause?: { code?: string; message?: string } }).cause;
      console.warn(
        `[github] percobaan ${attempt}/3 gagal: ${err}${cause ? ` | ${cause.code ?? cause.message}` : ''}`
      );
      if (attempt < 3) await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }

  return null;
}

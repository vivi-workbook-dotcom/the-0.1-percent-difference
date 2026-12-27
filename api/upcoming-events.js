// Vercel function: says whether the Luma calendar has an event that hasn't ended yet.
// It reads the calendar's public iCal feed, since the page can't see inside Luma's embed.
const FEED = "https://api.luma.com/ics/get?entity=calendar&id=cal-o3QsWZHj4c9rGZw";

export function hasUpcoming(ics, now = new Date()) {
  // iCal times look like 20261227T070000Z, which sorts correctly as text.
  const current = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  return ics
    .split("BEGIN:VEVENT")
    .slice(1)
    .some((event) => {
      const end = event.match(/^DTEND[^:\r\n]*:(\w+)/m);
      return end !== null && end[1] > current && !/^STATUS:CANCELLED/m.test(event);
    });
}

export default async function handler(req, res) {
  try {
    const response = await fetch(FEED, { signal: AbortSignal.timeout(5000) });
    const ics = await response.text();
    if (!response.ok || !ics.includes("BEGIN:VCALENDAR")) throw new Error(`Luma feed: ${response.status}`);
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600");
    res.status(200).json({ upcoming: hasUpcoming(ics) });
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: "Could not read the calendar" });
  }
}

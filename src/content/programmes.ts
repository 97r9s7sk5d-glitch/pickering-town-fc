/**
 * Digital matchday programmes, shown on the Matchday page (newest first).
 *
 * To add one: put the PDF in /public/programmes (e.g. /public/programmes/2026-09-26-grimsby-borough.pdf), then add
 * { matchId, file } below. `matchId` is the game's id in fixtures.ts, which gives the opponent and date. `file` can
 * also be a link to an online reader (Issuu, Joomag, Pitchero and so on). `cover` is an optional cover image.
 */
export type Programme = { matchId: string; file: string; cover?: string };

export const programmes: Programme[] = [
  { matchId: "f33", file: "/programmes/2027-01-02-knaresborough-town.pdf", cover: "/programmes/2027-01-02-knaresborough-town-cover.webp" },
  { matchId: "f31", file: "/programmes/2026-12-12-albion-sports.pdf", cover: "/programmes/2026-12-12-albion-sports-cover.webp" },
  { matchId: "f29", file: "/programmes/2026-11-28-rossington-main.pdf", cover: "/programmes/2026-11-28-rossington-main-cover.webp" },
  { matchId: "f25", file: "/programmes/2026-11-14-retford-united.pdf", cover: "/programmes/2026-11-14-retford-united-cover.webp" },
  { matchId: "f23", file: "/programmes/2026-11-07-bottesford-town.pdf", cover: "/programmes/2026-11-07-bottesford-town-cover.webp" },
  { matchId: "f21", file: "/programmes/2026-10-24-thackley.pdf", cover: "/programmes/2026-10-24-thackley-cover.webp" },
  { matchId: "f19", file: "/programmes/2026-10-13-dearne-district.pdf", cover: "/programmes/2026-10-13-dearne-district-cover.webp" },
  { matchId: "f17", file: "/programmes/2026-10-06-dearne-district.pdf", cover: "/programmes/2026-10-06-dearne-district-cover.webp" },
  { matchId: "f16", file: "/programmes/2026-10-03-handsworth.pdf", cover: "/programmes/2026-10-03-handsworth-cover.webp" },
  { matchId: "f14", file: "/programmes/2026-09-26-retford-fc.pdf", cover: "/programmes/2026-09-26-retford-fc-cover.webp" },
];

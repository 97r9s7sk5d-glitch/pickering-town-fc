/**
 * Fixtures, results and the league table.
 *
 * FIRST TEAM: the club's real 2026–27 list. Scores are [Pickering goals, opponent goals]. Kept up to date from the
 * NCEL website by scripts/sync-league.mjs (scores, attendances, scorers, kick-off times and new games), which only
 * edits the first-team lines, so keep each game on one line.
 * Home or away is only filled in where it's confirmed; games without a `venue` show "H/A TBC" until it's added.
 *
 * LADIES: from FA Full-Time.
 *
 * U18: no games yet. The U18 fixtures are still being put together, so the site shows an "in progress" message
 * instead (see `inProgressTeams`). Add the real games at the bottom of the list, or wire the pages to FA
 * Full-Time (see the README), then take "u18" out of `inProgressTeams`.
 */
/** Teams whose fixtures are still being put together: their tab and home page card show an "in progress" message. */
export const inProgressTeams: TeamId[] = ["u18"];

export type TeamId = "first" | "ladies" | "u18";

/** Tab and label names on the fixtures pages. */
export const teamNames: Record<TeamId, string> = {
  first: "First Team",
  ladies: "Ladies",
  u18: "U18",
};

/** How each side appears in a fixture line ("Pickering Town U18 v ..."). */
export const ourSideNames: Record<TeamId, string> = {
  first: "Pickering Town",
  ladies: "Pickering Town Ladies",
  u18: "Pickering Town U18",
};

export type Match = {
  id: string;
  /** Local kick-off time, ISO format without a timezone: "2026-09-26T15:00". */
  kickoff: string;
  team: TeamId;
  competition: string;
  opponent: string;
  /** "H" home, "A" away. Leave out while it's still to be confirmed. */
  venue?: "H" | "A";
  /** [Pickering goals, opponent goals]. Leave out until the match is played. */
  score?: [number, number];
  /**
   * A cup tie level after the match and settled by a penalty shoot-out: [Pickering, opponent]. The result then counts
   * as a win or a loss, and "Won 3–0 on penalties" shows with the score.
   */
  penalties?: [number, number];
  attendance?: number;
  /** Called off: listed with the results as "P–P" and left out of fixtures, form and the table. */
  postponed?: boolean;
  scorers?: string[];
};

export const matches: Match[] = [
  // FIRST TEAM results, from the NCEL's Pickering Town page (venue, competition, attendance, Pikes scorers).
  // Times on played games are the usual kick-offs and aren't shown.
  { id: "f01", kickoff: "2026-07-25T15:00", team: "first", competition: "NCEL Premier", opponent: "Bottesford Town", venue: "A", score: [0, 3], attendance: 180 },
  { id: "f02", kickoff: "2026-07-29T19:45", team: "first", competition: "NCEL Premier", opponent: "Retford United", venue: "A", score: [0, 2], attendance: 183 },
  { id: "f03", kickoff: "2026-08-04T19:45", team: "first", competition: "NCEL Premier", opponent: "Worsbrough Bridge Athletic", venue: "H", score: [2, 3], attendance: 254, scorers: ["Nathan Dyer (9)", "Charlie Thompson (38)"] },
  { id: "f04", kickoff: "2026-08-08T15:00", team: "first", competition: "FA Cup", opponent: "Crook Town", venue: "A", score: [0, 4], attendance: 226 },
  { id: "f05", kickoff: "2026-08-11T19:45", team: "first", competition: "NCEL Premier", opponent: "Rossington Main", venue: "A", score: [1, 4], attendance: 131, scorers: ["Michael Coulson (69)"] },
  { id: "f06", kickoff: "2026-08-15T15:00", team: "first", competition: "FA Vase", opponent: "Alnwick Town", venue: "H", score: [3, 1], attendance: 248, scorers: ["Souleymane Coulibaly (36, 88 pen)", "Wayne Brooksby (75)"] },
  { id: "f07", kickoff: "2026-08-21T19:45", team: "first", competition: "NCEL Premier", opponent: "Golcar United", venue: "H", score: [3, 1], attendance: 182, scorers: ["Nathan Dyer (34)", "Marshall Nock (42)", "Wayne Brooksby (86)"] },
  { id: "f08", kickoff: "2026-08-25T19:45", team: "first", competition: "NCEL Premier", opponent: "Albion Sports", venue: "A", score: [0, 2], attendance: 105 },
  { id: "f09", kickoff: "2026-08-28T19:45", team: "first", competition: "NCEL Premier", opponent: "Keighley Town", venue: "H", score: [4, 0], attendance: 174, scorers: ["Souleymane Coulibaly (19 pen, 28, 32 pen)", "George Thewlis (90)"] },
  { id: "f10", kickoff: "2026-09-08T19:45", team: "first", competition: "NCEL Premier", opponent: "Horbury Town", venue: "H", score: [3, 2], attendance: 123, scorers: ["Souleymane Coulibaly (5, 83)", "Michael Coulson (77)"] },
  { id: "f11", kickoff: "2026-09-11T19:45", team: "first", competition: "FA Vase", opponent: "Grangetown Boys Club", venue: "H", score: [3, 2], attendance: 252, scorers: ["Souleymane Coulibaly (4, 85)", "Marshall Nock (29)"] },
  { id: "f12", kickoff: "2026-09-15T19:45", team: "first", competition: "NCEL Premier", opponent: "Tadcaster Albion", venue: "A", score: [3, 0], attendance: 175, scorers: ["Cameron Blackburn (79)", "Souleymane Coulibaly (87)", "George Thewlis (89)"] },
  { id: "f13", kickoff: "2026-09-19T15:00", team: "first", competition: "NCEL Premier", opponent: "Penistone Church", venue: "A", score: [2, 2], attendance: 286, scorers: ["Joseph Bhaskaran (17)", "George Thewlis (19)"] },

  // FIRST TEAM fixtures, from the NCEL's Pickering Town page.
  { id: "f14", kickoff: "2026-09-26T15:00", team: "first", competition: "NCEL Premier", opponent: "Retford FC", venue: "H", score: [2, 1], attendance: 208, scorers: ["Dominic Weston (38)", "Souleymane Coulibaly (42)"] },
  { id: "f15", kickoff: "2026-09-29T19:45", team: "first", competition: "NCEL Premier", opponent: "Barton Town", venue: "A", score: [0, 4], attendance: 301 },
  { id: "f16", kickoff: "2026-10-03T15:00", team: "first", competition: "NCEL Premier", opponent: "Handsworth", venue: "H", score: [2, 1], attendance: 149, scorers: ["Souleymane Coulibaly (14)", "Joseph Bhaskaran (61)"] },
  { id: "f17", kickoff: "2026-10-06T19:45", team: "first", competition: "NCEL League Cup", opponent: "Dearne & District", venue: "H", score: [3, 1], attendance: 113, scorers: ["Connor Avison (9)", "Joseph Bhaskaran (14)", "Daniel Gibb (48)"] },
  { id: "f18", kickoff: "2026-10-10T15:00", team: "first", competition: "FA Vase", opponent: "Holker Old Boys", venue: "A", score: [1, 5], attendance: 115, scorers: ["Michael Coulson (34 pen)"] },
  { id: "f19", kickoff: "2026-10-13T19:45", team: "first", competition: "NCEL Premier", opponent: "Dearne & District", venue: "H", score: [1, 1], attendance: 181, scorers: ["Riley Cooper (45)"] },
  { id: "f20", kickoff: "2026-10-17T15:00", team: "first", competition: "NCEL Premier", opponent: "Parkgate", venue: "A", score: [1, 1], attendance: 119, scorers: ["Joseph Pratley (24)"] },
  { id: "f21", kickoff: "2026-10-24T15:00", team: "first", competition: "NCEL Premier", opponent: "Thackley", venue: "H", score: [0, 3], attendance: 112 },
  { id: "f22", kickoff: "2026-10-31T15:00", team: "first", competition: "NCEL Premier", opponent: "Frickley Athletic", venue: "A", score: [0, 2], attendance: 260 },
  { id: "f23", kickoff: "2026-11-07T15:00", team: "first", competition: "NCEL Premier", opponent: "Bottesford Town", venue: "H", score: [0, 1], attendance: 114 },
  { id: "f24", kickoff: "2026-11-11T19:45", team: "first", competition: "NCEL Premier", opponent: "Campion", venue: "A", score: [2, 5], attendance: 152, scorers: ["Michael Coulson (19)", "Riley Cooper (42)"] },
  { id: "f25", kickoff: "2026-11-14T15:00", team: "first", competition: "NCEL Premier", opponent: "Retford United", venue: "H", score: [2, 2], attendance: 151, scorers: ["Connor Avison (17)", "Souleymane Coulibaly (34)"] },
  { id: "f26", kickoff: "2026-11-17T19:45", team: "first", competition: "NCEL Premier", opponent: "Knaresborough Town", venue: "A", postponed: true },
  { id: "f27", kickoff: "2027-03-03T19:45", team: "first", competition: "NCEL Premier", opponent: "Worsbrough Bridge Athletic", venue: "A" },
  { id: "f28", kickoff: "2026-11-24T19:30", team: "first", competition: "North Riding Senior Cup", opponent: "Redcar Athletic", venue: "A", score: [2, 2], penalties: [3, 0] },
  { id: "f29", kickoff: "2026-11-28T15:00", team: "first", competition: "NCEL Premier", opponent: "Rossington Main", venue: "H", score: [3, 0], attendance: 123, scorers: ["Michael Coulson (37 pen)", "Souleymane Coulibaly (57, 75)"] },
  { id: "f30", kickoff: "2026-12-04T20:00", team: "first", competition: "NCEL Premier", opponent: "Golcar United", venue: "A", score: [3, 0], attendance: 232, scorers: ["Souleymane Coulibaly (63)", "Nathan Dyer (69)", "Riley Cooper (77)"] },
  { id: "f31", kickoff: "2027-03-06T15:00", team: "first", competition: "NCEL Premier", opponent: "Albion Sports", venue: "H" },
  { id: "f32", kickoff: "2026-12-19T15:00", team: "first", competition: "NCEL Premier", opponent: "Keighley Town", venue: "A", score: [6, 1], attendance: 71, scorers: ["Souleymane Coulibaly (8, 34, 53, 69)", "Michael Coulson (52, 61 pen)"] },
  { id: "f33", kickoff: "2027-01-02T13:30", team: "first", competition: "NCEL Premier", opponent: "Knaresborough Town", venue: "H" },
  { id: "f34", kickoff: "2027-01-09T15:00", team: "first", competition: "NCEL Premier", opponent: "Horbury Town", venue: "A" },
  { id: "f35", kickoff: "2027-01-16T15:00", team: "first", competition: "NCEL Premier", opponent: "Tadcaster Albion", venue: "H" },
  { id: "f36", kickoff: "2027-01-23T15:00", team: "first", competition: "NCEL Premier", opponent: "Penistone Church", venue: "H" },
  { id: "f37", kickoff: "2027-01-30T15:00", team: "first", competition: "NCEL Premier", opponent: "Retford FC", venue: "A" },
  { id: "f38", kickoff: "2027-02-05T19:45", team: "first", competition: "NCEL Premier", opponent: "Barton Town", venue: "H" },
  { id: "f39", kickoff: "2027-02-13T15:00", team: "first", competition: "NCEL Premier", opponent: "Handsworth", venue: "A" },
  { id: "f40", kickoff: "2027-02-20T15:00", team: "first", competition: "NCEL Premier", opponent: "Campion", venue: "H" },
  { id: "f41", kickoff: "2027-02-27T15:00", team: "first", competition: "NCEL Premier", opponent: "Dearne & District", venue: "A" },
  { id: "f42", kickoff: "2027-03-13T15:00", team: "first", competition: "NCEL Premier", opponent: "Parkgate", venue: "H" },
  { id: "f43", kickoff: "2027-03-20T15:00", team: "first", competition: "NCEL Premier", opponent: "Thackley", venue: "A" },
  { id: "f44", kickoff: "2027-04-03T15:00", team: "first", competition: "NCEL Premier", opponent: "Frickley Athletic", venue: "H" },
  { id: "f45", kickoff: "2027-01-12T19:45", team: "first", competition: "NCEL League Cup", opponent: "Frickley Athletic", venue: "A" },
  { id: "f46", kickoff: "2027-03-27T15:00", team: "first", competition: "NCEL Premier", opponent: "Thackley", venue: "A" },
  { id: "f47", kickoff: "2027-01-19T19:45", team: "first", competition: "North Riding Senior Cup", opponent: "Guisborough Town", venue: "H" },

  // LADIES, from FA Full-Time (North Riding Women's League Premier Division). CONFIRM: the dates of
  // the two September results, which were cut off in the screenshot (taken as Sunday 13 and 20 Sep).
  { id: "l01", kickoff: "2026-09-06T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Middlesbrough Girls Senior", venue: "H", postponed: true },
  { id: "l02", kickoff: "2026-09-13T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Middlesbrough Girls Senior", venue: "A", score: [1, 5] },
  { id: "l03", kickoff: "2026-09-20T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Northallerton Town Women", venue: "H", score: [1, 6] },
  { id: "l04", kickoff: "2026-09-27T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Wigginton Grasshoppers Ladies", venue: "A" },
  { id: "l05", kickoff: "2026-10-04T14:00", team: "ladies", competition: "NRWL Premier", opponent: "T.I.B.S Women", venue: "A" },
  { id: "l06", kickoff: "2026-10-11T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Redcar Athletic Ladies", venue: "H" },
  { id: "l07", kickoff: "2026-10-18T14:00", team: "ladies", competition: "NRWL Premier", opponent: "Linthorpe Academicals Women", venue: "H" },
];


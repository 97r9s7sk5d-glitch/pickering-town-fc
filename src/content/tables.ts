/**
 * League tables, one per team, shown on the Table page (and the first team's on the home page).
 * The first team's table is kept up to date from the NCEL website by scripts/sync-league.mjs. To update another,
 * copy the rows from the league's website in order and change `updated`.
 * W/D/L and goals are optional: the columns only show when every row has them.
 */
export type TableRow = {
  team: string;
  played: number;
  won?: number;
  drawn?: number;
  lost?: number;
  goalsFor?: number;
  goalsAgainst?: number;
  goalDifference: number;
  points: number;
};

export type LeagueTableData = {
  /** Tab label on the Table page. */
  label: string;
  title: string;
  /** When the rows were copied from the league's website. */
  updated: string;
  source: { name: string; url: string };
  /** The league's logo (on a white tile, as it has black lettering), linked to `source`. */
  logo?: { src: string; width: number; height: number; alt: string };
  /** The club's own row, matched by name and highlighted. */
  ownTeam: string;
  /** Coloured markers: top `promotion`, then play-offs down to `playoffs`, bottom `relegation`. 0 = none. */
  zones: { promotion: number; playoffs: number; relegation: number };
  rows: TableRow[];
};

export const firstTeamTable: LeagueTableData = {
  label: "First Team",
  title: "NCEL Premier Division 2026–27",
  updated: "28 November 2026",
  source: { name: "Northern Counties East League", url: "https://www.ncefl.org.uk/tables/" },
  logo: { src: "/images/ncel-logo.webp", width: 132, height: 160, alt: "Macron Northern Counties East Football League" },
  ownTeam: "Pickering Town",
  zones: { promotion: 1, playoffs: 5, relegation: 2 },
  rows: [
    { team: "Dearne & District", played: 22, won: 15, drawn: 2, lost: 5, goalsFor: 52, goalsAgainst: 26, goalDifference: 26, points: 47 },
    { team: "Barton Town", played: 19, won: 12, drawn: 4, lost: 3, goalsFor: 35, goalsAgainst: 13, goalDifference: 22, points: 40 },
    { team: "Retford FC", played: 20, won: 11, drawn: 5, lost: 4, goalsFor: 38, goalsAgainst: 25, goalDifference: 13, points: 38 },
    { team: "Bottesford Town", played: 19, won: 11, drawn: 4, lost: 4, goalsFor: 47, goalsAgainst: 19, goalDifference: 28, points: 37 },
    { team: "Campion", played: 22, won: 11, drawn: 3, lost: 8, goalsFor: 42, goalsAgainst: 36, goalDifference: 6, points: 36 },
    { team: "Retford United", played: 21, won: 9, drawn: 8, lost: 4, goalsFor: 47, goalsAgainst: 24, goalDifference: 23, points: 35 },
    { team: "Horbury Town", played: 21, won: 9, drawn: 5, lost: 7, goalsFor: 33, goalsAgainst: 23, goalDifference: 10, points: 32 },
    { team: "Handsworth", played: 21, won: 9, drawn: 5, lost: 7, goalsFor: 37, goalsAgainst: 39, goalDifference: -2, points: 32 },
    { team: "Knaresborough Town", played: 19, won: 9, drawn: 4, lost: 6, goalsFor: 41, goalsAgainst: 32, goalDifference: 9, points: 31 },
    { team: "Penistone Church", played: 22, won: 9, drawn: 4, lost: 9, goalsFor: 40, goalsAgainst: 38, goalDifference: 2, points: 31 },
    { team: "Albion Sports", played: 22, won: 9, drawn: 3, lost: 10, goalsFor: 36, goalsAgainst: 38, goalDifference: -2, points: 30 },
    { team: "Thackley", played: 22, won: 7, drawn: 6, lost: 9, goalsFor: 36, goalsAgainst: 39, goalDifference: -3, points: 27 },
    { team: "Frickley Athletic", played: 21, won: 7, drawn: 4, lost: 10, goalsFor: 35, goalsAgainst: 33, goalDifference: 2, points: 25 },
    { team: "Rossington Main", played: 20, won: 6, drawn: 7, lost: 7, goalsFor: 32, goalsAgainst: 31, goalDifference: 1, points: 25 },
    { team: "Golcar United", played: 21, won: 7, drawn: 4, lost: 10, goalsFor: 38, goalsAgainst: 44, goalDifference: -6, points: 25 },
    { team: "Pickering Town", played: 21, won: 7, drawn: 4, lost: 10, goalsFor: 31, goalsAgainst: 40, goalDifference: -9, points: 25 },
    { team: "Worsbrough Bridge Athletic", played: 19, won: 6, drawn: 2, lost: 11, goalsFor: 30, goalsAgainst: 36, goalDifference: -6, points: 20 },
    { team: "Tadcaster Albion", played: 22, won: 4, drawn: 8, lost: 10, goalsFor: 23, goalsAgainst: 42, goalDifference: -19, points: 20 },
    { team: "Parkgate", played: 21, won: 4, drawn: 6, lost: 11, goalsFor: 21, goalsAgainst: 44, goalDifference: -23, points: 18 },
    { team: "Keighley Town", played: 19, won: 0, drawn: 2, lost: 17, goalsFor: 11, goalsAgainst: 83, goalDifference: -72, points: 2 },
  ],
};

/** From FA Full-Time. CONFIRM the promotion/relegation places with the league (none marked for now). */
export const ladiesTable: LeagueTableData = {
  label: "Ladies",
  title: "North Riding Women's League Premier Division 2026–27",
  updated: "24 September 2026",
  source: { name: "FA Full-Time", url: "https://fulltime.thefa.com" },
  ownTeam: "Pickering Town Ladies",
  zones: { promotion: 0, playoffs: 0, relegation: 0 },
  rows: [
    { team: "Middlesbrough Girls Senior", played: 3, won: 3, drawn: 0, lost: 0, goalsFor: 12, goalsAgainst: 5, goalDifference: 7, points: 9 },
    { team: "Boro Rangers Juniors Women", played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 8, goalsAgainst: 5, goalDifference: 3, points: 3 },
    { team: "Northallerton Town Women", played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 7, goalsAgainst: 5, goalDifference: 2, points: 3 },
    { team: "T.I.B.S Women", played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 6, goalsAgainst: 4, goalDifference: 2, points: 3 },
    { team: "Redcar Athletic Ladies", played: 1, won: 1, drawn: 0, lost: 0, goalsFor: 3, goalsAgainst: 2, goalDifference: 1, points: 3 },
    { team: "Wigginton Grasshoppers Ladies", played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 6, goalsAgainst: 7, goalDifference: -1, points: 1 },
    { team: "Guisborough Town Ladies", played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 5, goalsAgainst: 10, goalDifference: -5, points: 1 },
    { team: "Pickering Town Ladies", played: 2, won: 0, drawn: 0, lost: 2, goalsFor: 2, goalsAgainst: 11, goalDifference: -9, points: 0 },
  ],
};

export const leagueTables = [firstTeamTable, ladiesTable];

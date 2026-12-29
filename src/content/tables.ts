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
  updated: "29 December 2026",
  source: { name: "Northern Counties East League", url: "https://www.ncefl.org.uk/tables/" },
  logo: { src: "/images/ncel-logo.webp", width: 132, height: 160, alt: "Macron Northern Counties East Football League" },
  ownTeam: "Pickering Town",
  zones: { promotion: 1, playoffs: 5, relegation: 2 },
  rows: [
    { team: "Dearne & District", played: 26, won: 19, drawn: 2, lost: 5, goalsFor: 67, goalsAgainst: 31, goalDifference: 36, points: 59 },
    { team: "Bottesford Town", played: 25, won: 14, drawn: 5, lost: 6, goalsFor: 60, goalsAgainst: 29, goalDifference: 31, points: 47 },
    { team: "Retford United", played: 25, won: 13, drawn: 8, lost: 4, goalsFor: 58, goalsAgainst: 30, goalDifference: 28, points: 47 },
    { team: "Barton Town", played: 22, won: 13, drawn: 4, lost: 5, goalsFor: 41, goalsAgainst: 20, goalDifference: 21, points: 43 },
    { team: "Retford FC", played: 25, won: 12, drawn: 6, lost: 7, goalsFor: 50, goalsAgainst: 39, goalDifference: 11, points: 42 },
    { team: "Campion", played: 26, won: 13, drawn: 3, lost: 10, goalsFor: 49, goalsAgainst: 44, goalDifference: 5, points: 42 },
    { team: "Knaresborough Town", played: 23, won: 12, drawn: 4, lost: 7, goalsFor: 49, goalsAgainst: 35, goalDifference: 14, points: 40 },
    { team: "Handsworth", played: 24, won: 10, drawn: 5, lost: 9, goalsFor: 41, goalsAgainst: 44, goalDifference: -3, points: 35 },
    { team: "Horbury Town", played: 25, won: 9, drawn: 7, lost: 9, goalsFor: 41, goalsAgainst: 35, goalDifference: 6, points: 34 },
    { team: "Albion Sports", played: 26, won: 10, drawn: 3, lost: 13, goalsFor: 47, goalsAgainst: 49, goalDifference: -2, points: 33 },
    { team: "Rossington Main", played: 24, won: 8, drawn: 8, lost: 8, goalsFor: 45, goalsAgainst: 39, goalDifference: 6, points: 32 },
    { team: "Penistone Church", played: 25, won: 9, drawn: 5, lost: 11, goalsFor: 43, goalsAgainst: 44, goalDifference: -1, points: 32 },
    { team: "Frickley Athletic", played: 24, won: 9, drawn: 4, lost: 11, goalsFor: 43, goalsAgainst: 39, goalDifference: 4, points: 31 },
    { team: "Pickering Town", played: 23, won: 9, drawn: 4, lost: 10, goalsFor: 40, goalsAgainst: 41, goalDifference: -1, points: 31 },
    { team: "Thackley", played: 25, won: 8, drawn: 6, lost: 11, goalsFor: 40, goalsAgainst: 43, goalDifference: -3, points: 30 },
    { team: "Golcar United", played: 24, won: 8, drawn: 5, lost: 11, goalsFor: 42, goalsAgainst: 50, goalDifference: -8, points: 29 },
    { team: "Parkgate", played: 26, won: 7, drawn: 7, lost: 12, goalsFor: 33, goalsAgainst: 52, goalDifference: -19, points: 28 },
    { team: "Tadcaster Albion", played: 25, won: 6, drawn: 8, lost: 11, goalsFor: 29, goalsAgainst: 44, goalDifference: -15, points: 26 },
    { team: "Worsbrough Bridge Athletic", played: 23, won: 6, drawn: 2, lost: 15, goalsFor: 31, goalsAgainst: 50, goalDifference: -19, points: 20 },
    { team: "Keighley Town", played: 22, won: 0, drawn: 2, lost: 20, goalsFor: 14, goalsAgainst: 105, goalDifference: -91, points: 2 },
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

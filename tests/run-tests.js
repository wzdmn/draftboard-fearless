"use strict";
/* Node tests: extract the pure CORE section from ../index.html and exercise it.
   Run: node tests/run-tests.js   (exit code 0 = all pass) */
const fs = require("fs");
const path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const coreSrc = html.split("/* === CORE START === */")[1].split("/* === CORE END === */")[0];
const DraftCore = new Function(coreSrc + "; return DraftCore;")();

let pass = 0, fail = 0;
function check(name, cond, detail) {
  if (cond) { pass++; console.log("  PASS " + name); }
  else { fail++; console.log("  FAIL " + name + (detail ? " — " + detail : "")); }
}
function eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

/* --- fearless-ban logic --- */
console.log("fearless bans");
const s = DraftCore.emptyState();
check("no bans before any game", eq(DraftCore.fearlessBans([]), []));
s.completedGames = [
  { bluePicks: ["Siege Marksman", "Hookmaster", null], redPicks: ["Void Weaver", null] },
  { bluePicks: ["Hookmaster", "Bulwark Titan"], redPicks: ["Siege Marksman"] }
];
check("picks from both sides banned, de-duplicated",
  eq(DraftCore.fearlessBans(s.completedGames).sort(),
     ["Bulwark Titan", "Hookmaster", "Siege Marksman", "Void Weaver"]));
check("fearless-banned pick unavailable", !DraftCore.isAvailable("Siege Marksman", s));
s.blueBans = ["Arcane Artillery", null, null, null, null];
s.redPicks = ["Blade Dancer", null, null, null, null];
check("current ban unavailable", !DraftCore.isAvailable("Arcane Artillery", s));
check("current pick unavailable", !DraftCore.isAvailable("Blade Dancer", s));
check("untouched archetype available", DraftCore.isAvailable("Grove Keeper", s));
check("unavailable reason labelled",
  DraftCore.unavailableNames(s)["Siege Marksman"] === "fearless-banned");

/* --- scoring --- */
console.log("scoring");
const pool = DraftCore.SYNTHETIC_POOL;
check("synthetic pool has 30 archetypes, 6 per role",
  pool.length === 30 && DraftCore.ROLES.every(r => pool.filter(x => x.roles.includes(r)).length === 6));
const siege = pool.find(x => x.name === "Siege Marksman");
const dawn = pool.find(x => x.name === "Dawn Guardian");
const syn = DraftCore.synergyBetween(siege, dawn);
check("peel+scaling synergy detected", syn.score > 0 && syn.hits.join(" ").includes("peel"));
const hook = pool.find(x => x.name === "Hookmaster");
check("synthetic counter edge applies",
  DraftCore.counterBonus(hook, siege).score >= 3);
check("counter edge is antisymmetric-ish",
  DraftCore.counterBonus(siege, hook).score < 0);
const scored = DraftCore.scorePick(siege, ["Dawn Guardian", "Bulwark Titan"], ["Hookmaster"], pool);
check("score has parts + explanations",
  typeof scored.total === "number" && scored.explanations.length >= 2 && "synergy" in scored.parts);
check("role need detected", eq(DraftCore.neededRoles(["Bulwark Titan"], pool),
  ["Jungle", "Mid", "Bottom", "Support"]));
const recState = DraftCore.emptyState();
recState.bluePicks = ["Bulwark Titan", "Ember Charger", "Void Weaver", null, null];
recState.redPicks = ["Hookmaster", null, null, null, null];
recState.completedGames = [{ bluePicks: ["Siege Marksman"], redPicks: [] }];
const recs = DraftCore.recommend(recState, pool, { limit: 5 });
check("recommendations exclude fearless + drafted",
  recs.length === 5 && !recs.some(r => ["Siege Marksman", "Hookmaster", "Void Weaver"].includes(r.name)));
check("recommendations sorted descending",
  recs.every((r, i) => i === 0 || recs[i - 1].total >= r.total));
check("role-filtered recommendations respect role",
  DraftCore.recommend(recState, pool, { role: "Support", limit: 10 })
    .every(r => pool.find(x => x.name === r.name).roles.includes("Support")));

/* --- tendency stats --- */
console.log("tendency profiler");
const t = DraftCore.tendencyProfile(DraftCore.SYNTHETIC_HISTORY);
check("games counted", t.games === 6);
check("most-picked is Hookmaster at 50% (3 of 6)",
  t.pickRates[0].name === "Hookmaster" && t.pickRates[0].count === 3 && t.pickRates[0].rate === 50,
  JSON.stringify(t.pickRates[0]));
check("first-pick pattern found", t.firstPicks[0].name === "Hookmaster" && t.firstPicks[0].count === 3);
check("side bias computed", t.sideBias.blueGames === 4 && t.sideBias.redGames === 2 &&
  t.sideBias.blueShare === 66.7 && t.sideBias.blueWinRate === 100 && t.sideBias.redWinRate === 0);
check("empty history is safe", DraftCore.tendencyProfile([]).games === 0);

/* --- CSV parse / round-trip --- */
console.log("csv");
const champCSV = '# comment line\nname,role,power,early,late,cc,damage,tags\n"Test, Champion",Mid/Support,8,6,7,5,AP,burst|cc\nPlain One,Top,5,5,5,5,AD,tank\n';
const champs = DraftCore.parseChampionCSV(champCSV);
check("quoted commas + comments parsed", champs.length === 2 && champs[0].name === "Test, Champion");
check("multi-role + tags parsed", eq(champs[0].roles, ["Mid", "Support"]) && eq(champs[0].tags, ["burst", "cc"]));
const matchCSV = "game,side,firstPick,picks,bans,result\n1,Blue,Hookmaster,A|B,C|D,W\n2,Red,Void Weaver,E|F,G,L\n";
const matches = DraftCore.parseMatchCSV(matchCSV);
check("match history parsed", matches.length === 2 && matches[1].side === "Red" &&
  eq(matches[0].picks, ["A", "B"]) && matches[0].result === "W");
const poolRound = DraftCore.parseChampionCSV(DraftCore.poolToCSV(pool));
check("pool CSV round-trips", poolRound.length === 30 && poolRound[0].name === pool[0].name &&
  poolRound.every((x, i) => x.power === pool[i].power));
const seriesCSV = DraftCore.seriesToCSV(s);
check("series CSV has header + rows", seriesCSV.startsWith("game,team,action,slot,name") &&
  seriesCSV.includes("Siege Marksman"));
const sample = fs.readFileSync(path.join(__dirname, "..", "sample-data.csv"), "utf8");
check("bundled sample-data.csv parses to 30 synthetic rows",
  DraftCore.parseChampionCSV(sample).length === 30 && /SYNTHETIC/i.test(sample));

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);

# DraftBoard — Fearless Draft & Macro Scouting Organizer

A polished, **fully offline, single-file web app** for MOBA coaches and analysts running
**fearless-draft** series (where anything picked in an earlier game is banned for the rest
of the series). No account, no network, no build step, no external assets.

> **Data note:** the bundled roster is **synthetic** — generic archetype names
> (e.g. “Siege Marksman”, “Hookmaster”) with invented stats. DraftBoard contains no
> third-party game names, artwork or assets and is not affiliated with any game publisher.
> Import your own roster/data via CSV to use real names you have rights to use.

## Quick start

Open `index.html` in any modern browser (double-click works — it runs from `file://`).
Or serve the folder: `python3 -m http.server` then visit `http://localhost:8000`.

Demo link for judges: enable GitHub Pages on this repo (Settings → Pages → deploy from
`main`, root) and link the Pages URL — the app is a static single file, so Pages just works.

## Features

- **Fearless-draft series tracker** — complete a game and every pick from both sides is
  automatically fearless-banned for the remaining games; undo restores the game and lifts its bans.
- **Pick/ban board** — Blue/Red picks and bans (5+5 each), assignment modes, click-to-clear slots.
- **Archetype pool with role filters** — All / Top / Jungle / Mid / Bottom / Support tabs plus
  free-text search over name, role, damage type and tags; unavailable entries show *why*
  (fearless-banned vs already drafted).
- **Synergy / counter scoring** — every candidate is scored on base power, tag-pair synergy
  with your picks (e.g. peel + scaling), counter edges into enemy picks, damage balance,
  team CC, early/late curve and role need.
- **Draft recommendations with explanations** — top 5 next picks, each with a score breakdown
  and plain-language reasons (“adds missing AP damage (+2)”, “is countered by … (−3)”).
- **Opponent tendency profiler** — pick rates, first-pick patterns, ban rates, side bias
  (Blue/Red share and win rate per side) with an automatic warning for strong side preference.
  Ships with a labelled synthetic 6-game opponent history; import your own match-history CSV.
- **Import / export** — champion-roster CSV, match-history CSV, whole-series JSON
  (round-trips board + pool), series CSV, pool CSV. State also persists in `localStorage`.
- **Printable scouting report** — one click produces a clean print view: fearless bans,
  current draft, recommended picks with reasons, and opponent tendencies.

## CSV formats

Champion roster (`sample-data.csv` is a labelled synthetic example):

```csv
name,role,power,early,late,cc,damage,tags
Siege Marksman,Bottom,8,4,10,2,AD,scaling|dps|poke
```

- `role` may list several roles separated by `/` (e.g. `Mid/Support`); stats are 1–10;
  `damage` is `AD` or `AP`; `tags` are separated by `|`. Lines starting with `#` are comments.

Opponent match history:

```csv
game,side,firstPick,picks,bans,result
1,Blue,Hookmaster,Bulwark Titan|Ember Charger|Void Weaver|Siege Marksman|Hookmaster,Shadow Stalker|Arcane Artillery,W
```

## Tests

```bash
node tests/run-tests.js
```

27 assertions covering fearless-ban logic, synergy/counter scoring, recommendation
exclusion/sorting/role filtering, tendency statistics, and CSV parsing/round-trips.
The tests extract the pure logic core from `index.html`, so they test exactly what ships.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML + CSS + JS, zero dependencies) |
| `sample-data.csv` | Labelled synthetic roster, importable as-is |
| `tests/run-tests.js` | Node test suite for the embedded logic core |
| `METHODOLOGY.md` | How scoring/profiling works and its limits |
| `AI_SHOWCASE.md` | Template for the AI-workflow bonus write-up (fill in honestly) |
| `SUBMIT.md` | Devpost submission checklist, fields and video script |

## License

MIT — see [LICENSE](LICENSE).

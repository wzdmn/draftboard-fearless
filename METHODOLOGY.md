# Methodology — DraftBoard

*Submission write-up for the Cloud9 x JetBrains “Sky's The Limit” Hackathon 2026,
Category 2 (League of Legends Macro Scouting & Draft Management).*

## Problem

Fearless draft changes series preparation fundamentally: every pick in game 1 removes
that champion from games 2–5, so coaches must plan *across* the series, not game by game.
In practice this is tracked in spreadsheets or memory, where three questions are answered
slowly and error-prone under time pressure:

1. What is actually still available right now?
2. Given our picks and theirs, what should we take next — and why?
3. What does this opponent habitually do (first-picks, comfort picks, side preference)?

DraftBoard answers all three in one offline page a coach can run on a laptop at a venue
with no network.

## Approach

### Fearless tracking as a state machine
The series is the unit of state. Completing a game archives its picks/bans and derives the
fearless-ban set as the union of both sides' picks across completed games. Availability is
always computed from state (fearless ∪ current picks ∪ current bans), never stored
redundantly, so undoing a game automatically lifts exactly its bans. Unavailable pool
entries display their reason, because “why can't I pick this?” is the most common
mid-draft question.

### Explainable scoring, not a black box
Each candidate pick is scored additively, and every term emits a plain-language reason:

- **Base power** (imported stat, 1–10).
- **Synergy**: weighted tag-pair interactions with existing picks
  (e.g. `peel + scaling` = +2.4, `engage + teamfight` = +2.2, `pick + burst` = +1.8).
- **Counters**: explicit counter edges where known, plus generic rules that work on any
  imported roster (peel blunting engage, mobility vs heavy CC, poke soaked by frontline).
- **Composition**: missing AD/AP damage, low team CC, early strength covering a scaling comp.
- **Role fit**: bonus for filling an unfilled role, penalty for duplicating one.

Coaches distrust opaque numbers; an additive model they can audit line-by-line — and
override knowingly — is worth more than a marginally cleverer opaque one. Weights are
constants in one place in the source, so a team can tune them to its own philosophy.

### Opponent tendency profiling
From imported match history (or the labelled synthetic sample): pick rates, first-pick
patterns, ban rates, and side bias (share of games and win rate per side), with an
automatic flag when an opponent shows a strong side preference (≥65% Blue share) — the
actionable insight being “take their side, or ban their first-pick comfort”.

### Data honesty and IP safety
Bundled data is **synthetic**: generic archetype names (“Siege Marksman”, “Hookmaster”)
with invented stats, labelled as such in the UI, the CSV and this document. No third-party
names, artwork or assets are included. The CSV import path is the real-data path: a coach
loads their own roster, stats and scouting history. GRID data was optional for this
category and is not required; the import formats are deliberately simple enough to adapt
from GRID exports.

## Architecture choices

- **Single self-contained `index.html`** (HTML/CSS/JS, zero dependencies, no CDN):
  runs from `file://`, works offline at a venue, trivially hostable as a static demo.
- **Pure logic core**: fearless bans, scoring, tendency stats and CSV parsing are DOM-free
  functions in one marked section; the Node test suite extracts and tests exactly that
  shipped code (27 assertions).
- **Persistence**: `localStorage` for crash recovery mid-series, plus JSON export/import
  for sharing a series between coach and analyst, and CSV export for spreadsheet follow-up.
- **Printable scouting report**: a print stylesheet renders a one-page brief for the
  pre-game huddle.

## Limitations (stated plainly)

- Scoring weights and synthetic stats are heuristics, not learned from pro-play data;
  recommendations are a second opinion, not an oracle. Imported stats quality bounds output quality.
- Counter edges ship only for the synthetic pool; imported rosters rely on the generic
  tag rules until a team adds its own edges.
- Tendency rates are raw frequencies — no opponent-strength or patch adjustment, and small
  samples should be read with care (counts are always shown next to rates).
- No live draft-phase timer/order enforcement; the board is a planning/tracking surface.

## Future work

Learned synergy/counter weights from imported match corpora; draft-order simulation
(“if we take X, they likely take Y”); per-player comfort pools; GRID API ingestion;
series win-probability estimate as the fearless pool shrinks.

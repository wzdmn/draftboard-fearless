# SUBMIT.md — Cloud9 x JetBrains Sky's The Limit Hackathon 2026

- Official: https://cloud9.devpost.com/ · Rules: https://cloud9.devpost.com/rules
- **Deadline: Jan 12, 2027 11:00 AM PT = Jan 13, 2027 03:00 Beijing.** Submit a day early.
- Free entry · solo OK · age of majority · China not excluded (per rules check 2026-12-13 —
  re-read the rules page yourself before submitting; rules can change).
- **Category: 2 — League of Legends Macro Scouting & Draft Management**
  (best $6,000 + gift card + JetBrains pack + GDC trip; runner-up $2,000;
  bonus: Best AI-Powered Workflow Story $1,000).

## ⚠️ Required user steps (only you can do these)

1. **Genuinely build/open the project in a JetBrains tool** (required by the rules:
   at least one of JetBrains IDE / Junie / Air). E.g. install/open **WebStorm** (or
   PyCharm / IntelliJ IDEA), open the `draftboard-fearless` folder, run/preview
   `index.html`, make at least a small real edit or inspection pass, and let the IDE
   create its **`.idea/` folder — then commit `.idea/` to the repo** as evidence.
   Do not fake this; judges may check.
2. **Fill in `AI_SHOWCASE.md`** with your actual JetBrains/AI workflow (template inside;
   delete the honesty-note banner once filled truthfully) — this is your entry for the
   $1,000 Best AI-Powered Workflow Story bonus.
3. **Enable the demo link**: GitHub repo → Settings → Pages → Deploy from branch
   `main` / root → your demo URL will be `https://wzdmn.github.io/draftboard-fearless/`.
   Open it once to confirm it loads.
4. **Record the <3 min public YouTube demo** (script below), set visibility **Public**
   (not unlisted/private), copy the link.
5. **Take screenshots** (list below).
6. **Submit on Devpost** with your own account (fields below) and double-check the
   category selection before final submit. Nobody else can submit under your identity.

## Devpost fields (copy-ready)

- **Project name:** DraftBoard — Fearless Draft & Macro Scouting Organizer
- **Tagline:** Track fearless bans across a series, score every pick with reasons, and
  profile opponent tendencies — in one offline page.
- **Category:** Category 2 — League of Legends Macro Scouting & Draft Management
- **Built with:** HTML, CSS, JavaScript (vanilla, zero dependencies), Node.js (tests),
  [JetBrains tool you actually used — e.g. WebStorm / Junie], CSV, localStorage
- **Try it out (demo link):** https://wzdmn.github.io/draftboard-fearless/
- **Code repository:** https://github.com/wzdmn/draftboard-fearless (public, MIT)
- **Video demo:** [your public YouTube link, under 3:00]

**About the project (paste, then personalise the JetBrains/AI paragraph truthfully):**

> Fearless draft means game 1's picks are banned for the rest of the series — yet coaches
> still track that in spreadsheets. DraftBoard is a single offline web page that tracks
> fearless bans automatically as games complete, scores every available pick by synergy,
> counters, composition and role need with a plain-language explanation for each number,
> and profiles opponent tendencies (pick rates, first-pick patterns, side bias) from
> imported match history. It exports/imports JSON and CSV and prints a one-page scouting
> report for the pre-game huddle.
>
> Bundled data is synthetic — generic archetypes like “Siege Marksman” with invented
> stats, no third-party names or assets — and coaches import their own roster and
> scouting CSVs. The logic core is covered by 27 Node tests.
>
> [Your honest JetBrains/AI workflow paragraph — from your filled-in AI_SHOWCASE.md.]

**Methodology:** paste `METHODOLOGY.md` into the methodology/write-up field if Devpost
asks for one; otherwise link it in the About text.

## Screenshot list (5, in this order)

1. Hero board mid-draft: Blue/Red picks+bans filled, role tab selected, pool visible.
2. Fearless tray after completing Game 1 (struck-through bans) + a disabled pool card
   showing “fearless-banned”.
3. Recommendations panel close-up showing score breakdowns and explanations.
4. Opponent tendency profiler with synthetic history loaded (side-bias warning visible).
5. Printable scouting report (print preview) — or the import/export panel if print
   preview screenshots poorly.

Tip: set up state once (complete a game, load synthetic history, draft 3 picks), then
take all five without resetting.

## Video script (<3:00, aim ~2:30, screen recording + voiceover or captions)

| Time | Show | Say |
|---|---|---|
| 0:00–0:20 | Title/board | “In fearless draft, every pick bans that champion for the rest of the series. Coaches track this in spreadsheets. DraftBoard does it automatically — offline, in one page.” |
| 0:20–0:55 | Draft Game 1 picks/bans, click **Complete game** | “Complete a game and all ten picks become fearless-banned. The pool greys them out and tells you why. Undo lifts exactly those bans.” |
| 0:55–1:35 | Recommendations panel; hover/read one explanation; change a pick, watch scores move | “Every candidate is scored — synergy, counters, damage balance, CC, role need — and each score explains itself in plain language, so a coach can audit it, not just trust it.” |
| 1:35–2:05 | Load synthetic opponent history; point at side-bias warning | “The profiler reads opponent history: pick rates, first-pick habits, side bias. This opponent lives on Blue and first-picks Hookmaster — that's a ban or a side steal.” |
| 2:05–2:30 | Import `sample-data.csv`; export JSON; open print report | “Bundled archetypes are synthetic; import your own roster CSV. Export the series, or print a one-page scouting report for the huddle.” |
| 2:30–2:45 | Repo/tests briefly | “Open source, MIT, 27 tests on the logic core. Built with [JetBrains tool you used]. Thanks for watching.” |

## Final checklist

- [ ] Opened/built in a real JetBrains tool; `.idea/` committed
- [ ] `AI_SHOWCASE.md` filled in truthfully (bonus prize)
- [ ] GitHub Pages demo link live and tested in a private/incognito window
- [ ] YouTube video public and < 3:00
- [ ] 5 screenshots uploaded
- [ ] Category 2 selected; repo + demo + video links pasted; methodology included
- [ ] Submitted well before **Jan 13, 2027 03:00 Beijing**

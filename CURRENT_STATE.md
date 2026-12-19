# தமிழோடு விளையாடவா • Audit of 9449d1a

The findings below describe the starting revision. See IMPLEMENTATION_TRACKER.md for changes after the audit. Source, tests, Git history, media inventory, duration reports, dependency lock and deployment configuration were inspected. The old technical specifications are proposals. README and the browser entry point describe the shipped game.

## Inventory

| Level | Stable garden indices | Content and progression |
|---|---|---|
| Uyir | 0–6 | 12 vowels in seven groups. Hear, see, build, mix, compare length and trace. |
| Mei | 7–18 | Pulli, six-letter families in batches, ந ண ன, ல ள ழ and ர ற comparisons. |
| Uyirmei | 19–26 | க chant, long A, I, U, left and wrapping signs, dots in words and 20-item mixed check. Rotating rows cover combinations. Level 4 opens after four gardens. |
| Words | 27–32 | Family, food, animals, body, home and colours. 18 picture, reading and spelling targets. |
| Phrases | 33–35 | Coloured houses, animal actions and people at home. Nine phrases, including swap and ordering. |
| Reading | 36–38 | Three longer sentences plus flower and pond stories, object questions and retelling. |

Map, free Explore, eight-question review, butterfly game, replay, chants, shelf, pond, outfits and parent controls already work. Keep player choice, active/parked sessions, early unlocks and gentle retries. Reviews use boxes, successes in two sessions and two types. Seven baseline unit tests and the validator pass. Three Chrome suites cover the 39 gardens, paced audio, old data, mock microphone, illustrations and tablet layouts. Timing, human language review and physical devices require separate evidence.

## Findings by priority

* **P0** garden.js immediately saves fresh state on unsuccessful parse or migration. A corrupt, future-version or temporarily unreadable save can be overwritten. Recover without deleting the original. Validate imported tasks and indices before rendering.
* **P1** UI copy is scattered across imperative HTML and DOM updates. Controls are largely English. No language choice or placement. Tamil book forms use local Noto and authored units. The inventory reports 247 by inserting ஃ into validation, but path.js has 246 addressable letters. Provide a separate learning entry without moving existing word indices. Confirm the aytham recording before adding audio.
* **P1** 410 manifest entries, synthetic female voice, 95 duration pairs. Single-player generation cancellation already exists. Audio failure currently advances silently. Timing does not establish Tamil quality. Request a fluent review of short/long contrasts, ழ/ள/ல, ற/ர, ன/ந/ண, spoken versus written forms, retroflex signs and examples. Keep replaceable recordings. Optional MediaRecorder is released on navigation, with no upload. Add explicit discard and handle hidden pages.
* **P1** One active localStorage slot, partial import validation and little recovery guidance. Profile metadata alone does not isolate siblings. No independent skill history. Avoid crediting prompted responses and speaking completion as proof of mastery.
* **P1** No worker or install manifest. Import map versions protect the shell but not offline learning. Static root of main is deployed under a project path. No server, build phase or runtime package required.
* **P2** Touch-friendly controls and reduced motion exist. Test Tamil labels, keyboard focus, short landscape, small phones and large screens. Existing 650px layout leaves space unused. Focus and non-audio support need checks. No timed tests or punitive mechanics required.
* **P2** Art is inline and local, audio is several MB and preload is eager per garden. Keep the first screen small, load new games on demand and measure requests. Modularize without introducing a framework. Validate new references, item reachability, translations and persistence deterministically.
* **P3** More fluent recordings, richer conversations, physical classroom trials, screen-reader and native device review. No compliance or native accuracy claim. No online accounts, trackers, third-party runtime services or child identifiers are needed.

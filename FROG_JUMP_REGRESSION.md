# Frog Jump Adventure • P0 regression report

**Pre-release verification of version 12 against the deployment at 1ccd1a2.** This report supersedes earlier claims that checking the CSS source verified the layout.

## Reproduction and diagnosis

Playwright opened the public [GitHub Pages app](https://manisnow.github.io/thamizhodu-vilaiyadava/) in an isolated desktop Chrome profile. Games → Frog Jump Adventure → First steps reproduced the invisible pond at all seven sizes. The browser loaded garden.css and i18n.css with HTTP 200 and parsed both stylesheets. No service worker was registered. games.js loaded without a version query.

1. The old renderer constructed a detached .game-page, then sent a different .game-page-wrapper to the screen. The viewport layout rules never matched. At 1280 × 720 the mounted wrapper was a normal block 602px wide in a 650px main, about 498px tall. The 100% height of #g-live had no definite parent height. Its flex child .arcade-pond could shrink to zero. The scenery, the pad row and each pad holder were absolutely positioned. They contributed no height. Overflow clipping hid 110px buttons inside the zero-height pond.
2. The global button rule had been replaced by a bare button token immediately before button:enabled:hover. That creates a descendant selector and leaves out the original base declarations. Pause computed to browser gray. The full navigation row, a narrow flex title and inherited anywhere wrapping forced words to split.
3. An incorrect answer inserted a new question into the live list. The counter grew to 17. Reviews now reuse an available later round with an intervening question when possible. The guided retry earns no first-try credit. Sound garden retains its existing behavior.

## Measurements

First bilingual question. Heights are CSS pixels. Each pair is the previous live release followed by the version 12 candidate using the same viewport. The document column measures scrollHeight. The other pairs are clientHeight. Header is the game toolbar alone. The frog column is the rounded bounding rectangle height of the rendered illustration. Letter selection is randomized. The original report measured 631px document height at 320px and a 499px desktop wrapper. This Chrome run measured 605px and 498px respectively.

| Viewport | Document | Wrapper | Header | Pond | Pad row | Button | Frog after |
|---|---|---|---|---|---|---|---|
| 320 × 568 | 605 → 568 | 456 → 568 | 278 → 83 | 0 → 381 | 0 → 118 | 55 → 118 | 134 |
| 375 × 667 | 667 → 667 | 357 → 667 | 167 → 86 | 0 → 495 | 0 → 139 | 55 → 139 | 157 |
| 390 × 844 | 844 → 844 | 360 → 844 | 168 → 87 | 0 → 671 | 0 → 144 | 55 → 144 | 163 |
| 768 × 1024 | 1024 → 1024 | 500 → 1024 | 201 → 77 | 0 → 827 | 0 → 252 | 101 → 252 | 314 |
| 1280 × 720 | 720 → 720 | 498 → 720 | 199 → 85 | 0 → 517 | 0 → 169 | 110 → 169 | 196 |
| 1366 × 768 | 768 → 768 | 500 → 768 | 201 → 85 | 0 → 563 | 0 → 185 | 110 → 185 | 214 |
| 1920 × 1080 | 1080 → 1080 | 501 → 1080 | 202 → 85 | 0 → 858 | 0 → 252 | 110 → 252 | 318 |

The corrected document fits all seven viewports. The smallest first-question pond occupied over 67% of the screen height. I inspected screenshots at each size for the title, text, frog, pad art, glyphs, controls, progress and empty areas. The status panel now takes its own space during a retry.

## Changes

- games.js mounts a single real wrapper with the correct class, keeps one mute button, removes redundant navigation from the round and leaves Pause and Exit available.
- garden.css restores the shared button styles and removes the broken embedded arcade section. games.css scopes the game layout and places the pond, touch grid, feedback and text in a responsive layout without clipping the pond.
- games-art.js reuses the existing full-body Muthu art and outfit. One responsive grid supplies the landing centers and hit targets.
- games-engine.js keeps the 16-question goal fixed while preserving retry and review. The storage schema did not change.
- index.html uses version 12 across the shell, CSS and import map including previously unversioned game modules. There is no service worker to invalidate. Returning clients must first receive the updated HTML. Check the public page and its asset versions again after deployment.
- visual-test.mjs and frog-jump-verify.js replace source-text checks with real interactions. frog-engine.test.js covers retries, late misses, all difficulty levels and Sound garden. package.json exposes the regression suite.

## Verification

The app has no separate bundler. The release files were served unchanged by a loopback server under /thamizhodu-vilaiyadava/. Run npm run test:frog with Chrome installed. The script runs three engine tests and a full First steps game at each size. It writes fresh screenshots and results.json to .tools/p0/. The local evidence gallery includes a separate capture of the public deployment before the fix.

- **Pass** on Chrome 159.0.8154.108, 7 of 7 viewport journeys, 112 completed rounds. Smaller viewports used touch emulation. Larger viewports used a mouse. No forced clicks. No failed resource responses or page errors.
- **Pass** for replay, first wrong tap, corrective feedback and a successful guided retry. The denominator remained 16. Question two checked listening, pause and resume. The test then toggled mute through the UI to use the visual target. After completion, the UI showed 16 lotus flowers. Reload preserved one completion, 16 rounds, 15 first tries, the previously earned garden flower, its position, colour and the outfit. Exit was also exercised during a live round.
- **Pass** for pond height, frog and letter bounds, pad containment, ancestor clipping, label wrapping, font readiness, button overlap, viewport scrolling and document.elementFromPoint at every enabled answer center. The full journeys used reduced motion for reproducible captures. Separate checks exercised normal motion at 320px with 21 samples per jump, keyboard selection, three-pad landings, Tamil, English and bilingual instructions and the versioned asset requests.
- **Pass** for npm test (content validation, checkJs and seven lesson tests), six progress tests and npm run browser (39 gardens).

These are browser viewport emulations. Physical phone and Safari testing and post-deployment checks are outside this pre-release report.

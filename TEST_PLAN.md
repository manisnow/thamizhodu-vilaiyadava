# Verification

Run npm test for curriculum, checkJs and deterministic learning tests. Run npm run browser for 39 gardens on the Pages subpath in Chrome. Run that command separately with PLAYTEST=1 and ARTTEST=1 for audio and rendering. Use isolated browser contexts with disposable data only.

1. New user starts, skips or changes language and avatar, tries placement. Check all language modes during navigation, recording and a retry.
2. Complete a lesson with a miss, guidance and a correct retry. Reopen the garden. Confirm flower, outfit, partial word, mastery and parked attempts. Repeat with v1 and v2, bad JSON and disabled storage.
3. Exercise each game via touch and keyboard. Every target must be offered, cues must work muted and replay, pause and exit must cancel previous audio. Verify recording denial, discard and release. No verdict on pronunciation.
4. Verify daily proportions with controlled clocks, confusion scheduling, avoidance of guided mastery, badges and retention. Check two learners, JSON round trip and rejection of malformed input without data loss.
5. Run offline after confirmed content download, reload, finish an activity and test a returning user. Check subpath assets, error indicators, retry and cold startup.
6. Review screenshots at 320, 375, 390, 430, 768, 1024, 1440 and 1920px including landscape. Check Tamil marks, contrast, spacing, visible focus, quiet motion and touch targets. Inspect representative desktop and phone screenshots. Record browsers and emulation separately.
7. Check first-load resources and console. Report Lighthouse only when measured. Native audio and child usability, real iOS/Android and assistive technology require separate trials. Never deploy by running tests.

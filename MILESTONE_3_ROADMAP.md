# Milestone 3 Roadmap: Skills and Daily Activity

**Status**: Ready to start (M2 complete, adapt.js stub in place)

## Overview

Milestone 3 transforms the learning experience from "complete-all-gardens" to "personalized skill review". Instead of a fixed lesson path, learners will see a daily activity dashboard that prioritizes weak skills using spaced review principles.

## Key Features to Implement

### 1. Skill Tracking and Analysis (P1)

**What exists:**
- adapt.observe() collects per-skill events: { i, skill, correct, chosen, session, guided, ms }
- lesson.js records attempt history with correct/incorrect flags
- State tracks cumulative performance per garden

**What's needed:**
- Skill index abstraction: map each letter/sound to a skill ID
- Confusion matrix: which skills are confused for each other? (ல vs ள, ன vs ந, etc.)
- Performance metrics per skill:
  - Attempts: total count
  - Accuracy: (correct / attempts) × 100
  - Recent performance: last 5 attempts
  - Retrieval types seen: (decode, encode, etc.)
  - Days since last attempt
  - Time between first and second retrieval (spacing)

**Implementation approach:**
1. Create skills.js module to analyze adapt.observe() data
2. Add computeSkillMetrics(state) function
3. Store metrics in state.skills = { [skillId]: { accuracy, attempts, lastSeen, ... } }
4. Update on each lesson.record() call via event dispatch
5. Skip for P2+: ML-based prediction of optimal spacing intervals

### 2. Spaced Review Engine (P1)

**What exists:**
- games-engine.js has deterministic shuffling and question ranking
- gamesLevels tracks completion count per garden

**What's needed:**
- Determine which skills need review based on:
  - Accuracy < 80% → practice
  - 2+ days since last attempt → spaced review
  - Only 1 retrieval type seen → need variety
  - Confusion with other skills → comparative review
- Prioritize daily review (5-10 items) instead of all items
- Requeue missed items within same session

**Implementation approach:**
1. Create review.js module with selectSkillsForToday(state) function
2. Use skill metrics to rank by need (accuracy, spacing, retrieval type variety)
3. Return ordered array of skill indices for today's focus
4. Integrate with lesson.js to prefer these skills in next()
5. Show daily review activity on home screen

### 3. Daily Activity Dashboard (P1)

**What exists:**
- home.js has "Daily review" button in highlights section
- path.js defines lesson sequencing

**What's needed:**
- Replace static "Your path" section with personalized "Daily focus"
- Show 5-10 skills to work on today (not all 247 letters)
- Display skill status badges: 
  - 🔴 Needs practice (accuracy < 70%)
  - 🟡 Needs review (accuracy 70-90%, spaced review timing)
  - 🟢 Mastered (accuracy > 90%, 2+ retrieval types)
- Quick stats: "3 to practice, 2 to review, 15 mastered"
- Link each skill to its garden activity

**Implementation approach:**
1. Update home() in home.js to show daily focus
2. Use selectSkillsForToday() to get prioritized skills
3. Create skill badge component for rendering status
4. Add onclick handlers to navigate to relevant lesson
5. Show progress bar: "5 of 10 today completed"

### 4. Skill Badges and Progress (P1)

**What exists:**
- home.js shows flower count (s.flowers.length)
- garden.js displays garden completion with flower graphics

**What's needed:**
- Skill badges showing mastery level (1-5 stars or similar)
- Skill tiles grouped by garden (visual organization)
- Comparison view: "Weak in short vs long vowels"
- Parent insight: skill reports by garden/sound-type

**Implementation approach:**
1. Create badge component in activities.js or new file
2. Map s.skills metrics to visual representation
3. Update parents.js with skill-focused reports
4. Add "My skills" section to home screen (future P2 feature)

### 5. Guided Repetition for Weak Skills (P1)

**What exists:**
- lesson.js supports task.guided flag
- games.js shows guidance hints
- replay button already in place

**What's needed:**
- When accuracy < 60%, provide extra support:
  - Play sound twice (slow + normal)
  - Show correct answer after first attempt
  - Offer picture/context clues
  - Reduce number of choices
- Gradually reduce guidance as accuracy improves
- Track guidance usage (data for P2 adaptive difficulty)

**Implementation approach:**
1. Add guidance logic to lesson.js next() function
2. Check skill metrics: if accuracy < 60%, set task.guided = true
3. Update games-engine.js to handle reduced choices when guided
4. Record guidance usage in adapt.observe() data
5. Transition out of guidance at 70%+ accuracy

## Implementation Sequence

1. **Week 1: Core infrastructure**
   - Create skills.js module with skill metrics computation
   - Add computeSkillMetrics() and analysis functions
   - Hook adapt.observe() calls to update state.skills
   - Run tests: verify skill tracking works

2. **Week 2: Spaced review engine**
   - Create review.js with selectSkillsForToday()
   - Implement priority ranking algorithm
   - Integrate with lesson.js (prefer prioritized skills)
   - Add "Daily review" activity that shows top-N skills

3. **Week 3: Dashboard and visualization**
   - Update home.js to show daily focus instead of static path
   - Create skill badge components
   - Add quick stats display
   - Test rendering at all breakpoints

4. **Week 4: Weak skill support**
   - Add guidance detection to lesson.js
   - Implement reduced-choice questions in games-engine.js
   - Add slow audio option (if P2 feature allows)
   - Test guidance flow and transition logic

5. **Week 5: Parent insights and testing**
   - Add skill reports to parents.js
   - Create comparative analysis views
   - Run full end-to-end tests
   - Verify saved progress and skill data persistence

6. **Week 6: Documentation and handoff**
   - Update IMPLEMENTATION_TRACKER.md
   - Document skill system architecture
   - Create user guide for skill-based learning
   - Prepare for Milestone 4

## Data Structures

### Skills Metrics (state.skills)
```
state.skills = {
  "0": { // skill index (letter/sound)
    attempts: 12,
    correct: 10,
    accuracy: 83.3,
    lastAttempt: 1735689600000, // timestamp
    daysSinceLast: 2,
    retrievalTypes: ["Decode", "Encode"], // diverse practice
    confusedWith: [1, 8, 11], // indices of frequently confused skills
    guided: 2, // times guidance was used
    masteredOn: 1735603200000, // when mastery reached
  },
  // ... 246 more skills
}
```

### Daily Focus (from selectSkillsForToday)
```
[
  { skillId: 42, reason: "practice", accuracy: 55 },
  { skillId: 128, reason: "spacing", daysSince: 3 },
  { skillId: 85, reason: "retrieval_variety", types: ["Decode"] },
  // ... up to 10 skills
]
```

## Testing Strategy

### Unit Tests (lesson.test.js extended)
- Skill metrics computed correctly from attempt history
- Spaced review priority ranking works as expected
- Guidance triggered at correct accuracy thresholds
- Transition out of guidance works

### Browser Tests
- Daily dashboard renders without layout shift
- Skill badges display correct status
- Clicking skill navigates to correct lesson
- Mobile layout (320-768px) works

### Integration Tests
- Full learner journey: attempt → record → compute skills → see in daily review
- Multi-day learning: skills improve over time, review spacing changes
- Offline sync: skill metrics persist through save/reload

### Manual Testing
- Fluent speaker review of guidance messages
- Parent review of skill reports
- Accessibility check: screen reader on skill badges

## Success Criteria

✅ Skill tracking: Every lesson attempt updates accuracy metrics
✅ Spaced review: Daily dashboard shows 5-10 personalized skills
✅ Guidance: Weak skills (< 60%) receive extra support
✅ Persistence: Skill data survives save/reload cycles
✅ Performance: Dashboard loads in < 1 second
✅ Tests: 100% of M3 features covered by tests
✅ Deployment: Live at same GitHub Pages URL

## Blockers and Risks

**None identified** - all prerequisites complete:
- ✅ adapt.js infrastructure ready
- ✅ games-engine.js supports guidance flags
- ✅ lesson.js records correct/incorrect flags
- ✅ Browser tests confirm baseline stability

## Handoff for Next Agent

When M3 is complete, hand off with:
1. M3_COMPLETION.md documenting what was built
2. Updated IMPLEMENTATION_TRACKER.md showing M4 as next
3. NEXT_TASK.md with M4 roadmap (isolated learners, parent insights)
4. All tests passing (npm test, npm run browser)
5. Live deployment verified at https://manisnow.github.io/thamizhodu-vilaiyadava/

Do not stop after planning - implement and test all features before marking M3 complete.

# Tamil World · Letter Garden

The 39 gardens cover vowels, consonants, combinations, 18 words, nine phrases, three longer sentences and two three-page stories. Progress belongs to the current browser and origin under `tamil-world.uyir.v1`.

## Play locally

From the repository root run `python -m http.server 8000 --bind 127.0.0.1` and visit [Letter Garden](http://127.0.0.1:8000/). Use the same address on return. The browser needs HTTP to load the JavaScript modules and audio manifest.

## Progress and privacy

Continue resumes the most recent unfinished unlocked garden. Switching gardens keeps the other attempt on this device. Parents can open Levels 2–6 early and back up progress as JSON. The first 33 garden indices are preserved.

Finishing the word gardens opens phrases. Finishing phrases opens sentences and stories. Each finished story stays on the shelf. Butterfly Rush has ten untimed catches. Daily review offers eight prompts and leaves the current lesson in place.

The duration report in vowel-durations.csv covers five vowel pairs and five pairs in each of 18 consonant rows. Each measurement runs from the first through the last active 10 ms frame in the decoded audio, with a threshold of 2.5% of peak frame RMS or 0.001, whichever is greater. Regenerate measurements when replacing clips. Timing alone cannot establish pronunciation.

Level 3 offers seven sign gardens followed by a 20-item decoding check. The check prefers combinations without recorded practice and requires 18 correct first attempts. Level 4 opens after four sign gardens. Each word card introduces its sound and authored tiles before building or matching.

Record is optional and needs microphone access on HTTPS or localhost. Playback uses a temporary recording in memory. Leaving the card stops the microphone and discards the recording. There is no speech recognition, voice upload or audio in backups.

## Check the app

With Node 22 or newer run `npm ci`, then `npm test`. For the Chrome test run `npm run browser` with Chrome installed. The test uses a temporary browser profile and serves the project at its GitHub Pages subpath. Run `node validate.js` independently without installing packages.

## Publish

GitHub Pages serves the root of main at [Tamil World](https://manisnow.github.io/thamizhodu-vilaiyadava/). Publish index.html, garden.css, all browser modules in the repository root, fonts/, audio/manifest.json and all clip directories referenced by the manifest. Keep the tests and package files in source control too. No build or workflow change is needed.

The app uses a synthetic female Tamil voice from Google Translate. All clips are served locally, with balanced speech levels and adjusted short and long vowel timing. The original recordings remain in uyir-ezhuthukkal-cleaned/. To replace a recording, overwrite its MP3 at the same path, set the voice credit in audio/manifest.json and increment version. Rerun validation. Check spoken examples and praise with a native speaker before publishing.

## Course files

- content.js holds vowels, letter inventory, u-form overrides and praise.
- course.js defines families, examples, chants, sign groups and reading words.
- reading.js holds authored word and letter boundaries. reader.js handles phrases, sentences and story pages. fun.js handles Muthu, replay and garden activities.
- path.js assigns stable inventory and garden indices. Append new gardens instead of renumbering existing saves.
- lesson.js maintains attempts and spaced review. plans.js builds mei and uyirmei tasks.
- garden.js, activities.js and word-play.js handle screens and interaction. sound.js owns playback and prompts.js lists spoken instructions.
- parents.js handles the gate, local settings and progress files.

## Earlier planning documents

The following historical project overview describes broader plans beyond the playable phase.

## Overview

You now have comprehensive, production-ready specifications for implementing the **Tamil World** gamified Tamil language learning platform based on the Engineering PRD v1.0.

---

## What You Have

### 📚 Complete Documentation (4 Files, 44 KB)

1. **QUICK_REFERENCE.md** ⭐ START HERE
   - Project overview at a glance
   - 5-level game structure summary
   - Quick performance targets and acceptance criteria
   - Getting started guide

2. **IMPLEMENTATION_PLAN.md**
   - Full architecture overview
   - Game worlds and progression system
   - UI/UX standards and design principles
   - Reward and achievement systems
   - Security requirements
   - 4-phase development roadmap

3. **TECHNICAL_SPECIFICATION.md**
   - Complete database schema (9 tables)
   - REST API endpoints with examples
   - Frontend component architecture
   - State management patterns
   - TypeScript interfaces and types
   - External service integration
   - Performance and security guidelines

4. **FEATURES_SPECIFICATION.md**
   - Complete Level 1-5 specifications
   - 30 Tamil vowels and consonants with pronunciation
   - Game activities with detailed mechanics
   - Scoring systems for each activity
   - Mascot and avatar system details
   - Difficulty and progression mechanics

---

## Project Structure Overview

```
tamil-world-game/
├── QUICK_REFERENCE.md              # Start here!
├── IMPLEMENTATION_PLAN.md           # Detailed roadmap
├── TECHNICAL_SPECIFICATION.md       # APIs, schema, types
├── FEATURES_SPECIFICATION.md        # Game mechanics, curriculum
├── apps/
│   ├── web/                         # Next.js 15 frontend
│   │   ├── pages/
│   │   ├── components/
│   │   ├── stores/                  # Zustand state
│   │   └── styles/
│   └── api/                         # NestJS backend
│       ├── src/
│       │   ├── auth/
│       │   ├── lessons/
│       │   ├── progress/
│       │   ├── rewards/
│       │   ├── speech/
│       │   └── analytics/
│       └── test/
├── packages/
│   ├── ui/                          # Reusable components
│   ├── game-engine/                 # Phaser.js game logic
│   └── shared/                      # Types, utilities
├── docs/
│   ├── api-swagger.yaml
│   ├── deployment.md
│   └── architecture-decisions.md
└── infrastructure/
    └── azure/                       # Deployment config
```

---

## Game at a Glance

### 5 Progressive Learning Levels

| Level | Name | Age | Letters/Words/Phrases/Sentences | Activities | Speech Recognition |
|-------|------|-----|--------------------------------|------------|-------------------|
| 1 | Letter Garden | 4-6 | 30 Tamil letters | 4 games | Yes (80% threshold) |
| 2 | Word Forest | 5-7 | 50 beginner words | 3 games | Yes (pronunciation) |
| 3 | Phrase Village | 6-8 | 40 phrases | 3 games | Yes (fluency) |
| 4 | Sentence City | 7-9 | 30 sentences | 2 activities | Yes (multi-dimensional) |
| 5 | Story Kingdom | 8-10 | 10 stories | 3 activities | Yes (comprehension) |

### Core Game Loop
**See → Listen → Speak → Validate → Reward → Progress → Unlock Content**

---

## MVP Deliverables (Acceptance Criteria)

The documentation ensures you can deliver:

- ✅ All 5 levels playable end-to-end
- ✅ User progress persisted across sessions
- ✅ Reward system (coins, points, gems, badges)
- ✅ Speech validation for all activities
- ✅ Mobile responsive design
- ✅ Parent dashboard (progress tracking)
- ✅ Admin CMS (content management)
- ✅ GitHub Actions CI/CD pipeline
- ✅ COPPA compliance

---

## Development Timeline

### Phase 1: Foundation (Weeks 1-4)
- Monorepo setup (Turborepo)
- Database schema & migrations
- Authentication module
- Level 1 prototype
- **Deliverable**: Letter Garden playable

### Phase 2: Expansion (Weeks 5-8)
- Levels 2-5 implementation
- Avatar and reward systems
- Speech integration
- **Deliverable**: All levels playable

### Phase 3: Features (Weeks 9-12)
- Parent dashboard
- Admin CMS
- Analytics integration
- **Deliverable**: Full feature set

### Phase 4: Quality (Weeks 13-16)
- Comprehensive testing
- Mobile optimization
- Compliance review
- **Deliverable**: Production ready

---

## Tech Stack (Specified in PRD)

**Frontend**:
- Next.js 15 with TypeScript
- Tailwind CSS for styling
- Phaser.js for game rendering
- Zustand for state management
- React Query for data fetching

**Backend**:
- NestJS framework
- PostgreSQL database
- Redis for caching
- Azure Speech Services (speech recognition)
- Azure Storage (media assets)

**Testing**:
- Jest for unit tests
- Cypress for E2E tests
- Accessibility testing (WCAG)

**Deployment**:
- GitHub Actions for CI/CD
- Azure App Service
- Azure Database for PostgreSQL
- Azure CDN for assets

---

## Key Features Implemented

### 1. Speech Recognition
- Azure Speech Services with Tamil language support
- Real-time phonetic validation
- Confidence scoring (threshold: 70%)
- Pronunciation accuracy feedback
- Retry logic (up to 3 attempts per activity)

### 2. Reward System
- **Coins**: Avatar customization currency
- **Points**: Progression tracking
- **Gems**: Premium rewards
- **Streaks**: Daily play incentives
- **Badges**: 6 achievement types

### 3. Avatar & Customization
- Base characters with animations
- 20+ outfits and accessories
- Pets and companion animals
- Theme customization
- Unlock progression tied to level completion

### 4. Parent Dashboard
- Real-time progress overview
- Mastery reports by level
- Pronunciation accuracy trends
- Learning time analytics
- Strength/weakness identification

### 5. Admin CMS
- Lesson content management
- Story and audio upload
- Image asset management
- Achievement creation
- Reward configuration
- Versioning and publishing

---

## Content Curriculum

### Level 1: 30 Tamil Letters
- **12 Vowels** (Uyir): அ, ஆ, இ, ஈ, உ, ஊ, எ, ஏ, ஐ, ஒ, ஓ, ஔ
- **18 Consonants** (Mei): க, ங, ச, ஞ, ட, ண, த, ந, ப, ம, ய, ர, ல, வ, ழ, ள, ற, ன

### Levels 2-5
- 50 beginner words (animals, food, family, colors)
- 40 phrases (greetings, common expressions)
- 30 sentences (declarative, interrogative, imperative)
- 10 short stories (cultural, educational, entertaining)

---

## Security & Compliance

### COPPA (Children's Online Privacy Protection)
- ✅ No third-party tracking
- ✅ Parental verification required
- ✅ Minimal data collection
- ✅ Encrypted storage
- ✅ Parental controls
- ✅ No persistent user IDs in browser

### Data Protection
- Passwords: bcrypt hashing
- API: JWT tokens (12-hour expiration)
- Transmission: HTTPS only
- Storage: Encrypted at rest
- Rate limiting: 100 requests/5 min per IP

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Initial page load | < 2 seconds |
| Speech feedback | < 1 second |
| API response time | < 500ms (95th percentile) |
| Mobile FCP | < 1.5 seconds |
| Core Web Vitals | All green |

---

## Implementation Priorities

### Must Have (MVP)
1. Level 1 completely functional
2. Speech recognition working
3. Basic reward system
4. User progress persistence
5. Mobile responsive

### Should Have (Phase 2)
1. Levels 2-5 complete
2. Full avatar system
3. Achievement badges
4. Parent dashboard

### Nice to Have (Future)
1. Multiplayer challenges
2. AI tutor with adaptive difficulty
3. Handwriting recognition
4. Social features
5. Leaderboards

---

## Next Immediate Steps

### Week 1 Tasks
1. **Initialize project**
   ```bash
   npx create-turbo@latest tamil-world-game
   npm install
   ```

2. **Set up environment**
   - Create `.env` files for local development
   - Configure Azure credentials
   - Set up PostgreSQL connection

3. **Create database**
   - Run migrations from TECHNICAL_SPECIFICATION.md
   - Seed initial lesson content

4. **Start Level 1**
   - Implement "Hear & Repeat" activity
   - Set up Phaser.js game engine
   - Integrate speech recognition

---

## File References

All specification files are located at:
```
C:\manisnow\home\tamil-world-game\
```

### Reading Order
1. **QUICK_REFERENCE.md** (5 min read) - Overview
2. **IMPLEMENTATION_PLAN.md** (15 min read) - Architecture
3. **FEATURES_SPECIFICATION.md** (20 min read) - Game mechanics
4. **TECHNICAL_SPECIFICATION.md** (30 min read) - Implementation details

---

## Critical Success Factors

1. ✅ **Speech Recognition Accuracy** - Core differentiator
2. ✅ **Child-Friendly Design** - 60px touch targets, bright colors
3. ✅ **Performance** - < 2s load time on mobile
4. ✅ **COPPA Compliance** - Mandatory for child-focused app
5. ✅ **Parent Engagement** - Dashboard drives retention
6. ✅ **Content Quality** - Accurate Tamil pronunciation

---

## Resources & Documentation

- **Azure Speech Services**: https://learn.microsoft.com/en-us/azure/cognitive-services/speech-service/
- **Phaser.js**: https://phaser.io/documentation
- **NestJS**: https://docs.nestjs.com/
- **Next.js**: https://nextjs.org/docs
- **COPPA Compliance**: https://www.ftc.gov/business-guidance/resources/coppa-compliance-guide-business

---

## Support & Questions

Refer to the detailed specifications for:
- **Architecture questions** → IMPLEMENTATION_PLAN.md
- **API contracts** → TECHNICAL_SPECIFICATION.md
- **Game mechanics** → FEATURES_SPECIFICATION.md
- **Quick lookups** → QUICK_REFERENCE.md

---

## Status

✅ **PRD Analysis Complete**
✅ **Architecture Defined**
✅ **Database Schema Designed**
✅ **API Specifications Complete**
✅ **Game Mechanics Detailed**
✅ **Implementation Plan Ready**

🚀 **Ready to Begin Development!**


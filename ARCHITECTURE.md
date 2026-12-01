# Tamil World Game - Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        🌐 CLIENT LAYER                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │               Next.js 15 Frontend (React)                   │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  Pages (Home, Play, Worlds, Avatar, Rewards, etc.)     │ │  │
│  │  │  Components (UI, Game, Speech, Mascot, Animations)     │ │  │
│  │  │  Styles (Tailwind CSS)                                 │ │  │
│  │  │  State (Zustand: user, game, rewards, avatar stores)   │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │            Phaser.js Game Engine                       │ │  │
│  │  │  Renders all 5 game levels, animations, interactions   │ │  │
│  │  │  - Letter Garden (4 activities)                        │ │  │
│  │  │  - Word Forest (3 activities)                          │ │  │
│  │  │  - Phrase Village (3 activities)                       │ │  │
│  │  │  - Sentence City (2 activities)                        │ │  │
│  │  │  - Story Kingdom (3 activities)                        │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │         Speech Recognition UI Component               │ │  │
│  │  │  - Audio input capture & waveform display             │ │  │
│  │  │  - Real-time feedback                                 │ │  │
│  │  │  - Accuracy visualization                             │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          React Query (Data Fetching & Caching)        │ │  │
│  │  │  - Automatic API call optimization                    │ │  │
│  │  │  - Response caching                                   │ │  │
│  │  │  - Real-time synchronization                          │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          IndexedDB (Local Offline Cache)              │ │  │
│  │  │  - User profile & progress cache                      │ │  │
│  │  │  - Lesson content cache                               │ │  │
│  │  │  - Service Worker support                             │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                     │
│                        📱 PWA Support 📱                           │
│               (Works on Web, iOS, Android, Tablets)                │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                 HTTPS                      WebSocket
                    │                           │
         ┌──────────▼──────────┐    ┌──────────▼──────────┐
         │   REST API Calls    │    │  Real-time Updates  │
         │   - Authentication  │    │  - Progress sync    │
         │   - Lessons         │    │  - Rewards push     │
         │   - Progress        │    │  - Achievements     │
         │   - Rewards         │    └─────────────────────┘
         │   - Speech Validation│
         └─────────────────────┘
                    │
┌───────────────────▼────────────────────────────────────────────────┐
│                        🔧 API LAYER (Backend)                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                   NestJS Application                        │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          REST API Endpoints                           │ │  │
│  │  │  • Auth Controller (register, login, refresh)         │ │  │
│  │  │  • Lessons Controller (fetch by level)                │ │  │
│  │  │  • Progress Controller (track, update)                │ │  │
│  │  │  • Rewards Controller (claim, inventory)              │ │  │
│  │  │  • Achievements Controller (unlock, list)             │ │  │
│  │  │  • Avatar Controller (get, update)                    │ │  │
│  │  │  • Parent Controller (dashboard, reports)             │ │  │
│  │  │  • Admin Controller (CMS operations)                  │ │  │
│  │  │  • Analytics Controller (event tracking)              │ │  │
│  │  │  • Speech Controller (pronunciation validation)       │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          Business Logic Services                      │ │  │
│  │  │  • AuthService (JWT, password, COPPA compliance)     │ │  │
│  │  │  • LessonService (content management, caching)       │ │  │
│  │  │  • ProgressService (tracking, analytics)             │ │  │
│  │  │  • RewardService (scoring, distribution)             │ │  │
│  │  │  • AchievementService (validation, unlocking)        │ │  │
│  │  │  • SpeechService (Azure integration, validation)     │ │  │
│  │  │  • ReportService (parent dashboard data)             │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          Middleware & Guards                          │ │  │
│  │  │  • JWT Authentication                                 │ │  │
│  │  │  • Role-based Authorization                           │ │  │
│  │  │  • Request Validation                                 │ │  │
│  │  │  • Error Handling                                     │ │  │
│  │  │  • Logging & Monitoring                               │ │  │
│  │  │  • Rate Limiting                                      │ │  │
│  │  │  • CORS & Security Headers                            │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴──────────────┐
                    │                            │
              Database Calls              External APIs
                    │                            │
         ┌──────────▼─────────┐      ┌──────────▼──────────┐
         │   PostgreSQL       │      │  Azure Speech       │
         │   Connection Pool  │      │  Azure Storage      │
         │   (25 connections) │      │  Azure Identity     │
         └────────────────────┘      └───────────────────┘
                    │
┌───────────────────▼────────────────────────────────────────────────┐
│                        💾 DATA LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                   PostgreSQL Database                       │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │  Tables:                                               │ │  │
│  │  │  • users              (authentication & profiles)      │ │  │
│  │  │  • profiles           (user progress & stats)          │ │  │
│  │  │  • lessons            (game content)                   │ │  │
│  │  │  • progress           (user progress tracking)         │ │  │
│  │  │  • achievements       (earned badges & milestones)     │ │  │
│  │  │  • avatars            (customization data)             │ │  │
│  │  │  • rewards            (coins, points, gems)            │ │  │
│  │  │  • sessions           (play session tracking)          │ │  │
│  │  │  • analytics_events   (learning analytics)             │ │  │
│  │  │  • lesson_content     (JSON lesson definitions)        │ │  │
│  │  │                                                        │ │  │
│  │  │  Indexes:                                              │ │  │
│  │  │  • user_id (fast lookups)                              │ │  │
│  │  │  • lesson_id (content queries)                         │ │  │
│  │  │  • level (progression tracking)                        │ │  │
│  │  │  • created_at (time-series queries)                    │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │            Redis Cache Layer                          │ │  │
│  │  │  • Session storage (JWT tokens, temp data)            │ │  │
│  │  │  • Lesson cache (frequently accessed content)         │ │  │
│  │  │  • User profile cache (< 5 min TTL)                   │ │  │
│  │  │  • Leaderboard data (real-time scores)                │ │  │
│  │  │  • Rate limiting counters                             │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │          Azure Storage (Media Assets)                 │ │  │
│  │  │  • Images (lesson visuals, backgrounds, UI)           │ │  │
│  │  │  • Audio (pronunciations, story narration)            │ │  │
│  │  │  • Videos (story clips, instructional)                │ │  │
│  │  │  • Served via CDN for optimal performance             │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  │  ┌────────────────────────────────────────────────────────┐ │  │
│  │  │        Azure Cognitive Services (Speech)              │ │  │
│  │  │  • Speech-to-text (Tamil pronunciation recognition)   │ │  │
│  │  │  • Phonetic matching (letter/word accuracy)           │ │  │
│  │  │  • Confidence scoring (pronunciation confidence)      │ │  │
│  │  │  • Language model: Tamil (ta-IN)                      │ │  │
│  │  │  • API: RESTful endpoints with low latency            │ │  │
│  │  └────────────────────────────────────────────────────────┘ │  │
│  │                                                              │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


## Deployment Architecture

```
┌────────────────────────────────────────────────────────────┐
│                      GitHub Repository                     │
│  • Source code (Next.js, NestJS)                          │
│  • Infrastructure as Code (ARM templates)                  │
│  • CI/CD configuration (GitHub Actions)                    │
└────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
           ┌────────▼─────────┐  ┌──────▼───────────┐
           │  GitHub Actions  │  │  Automated Tests │
           │  - Lint Check    │  │  - Jest          │
           │  - Build         │  │  - Cypress       │
           │  - Test          │  │  - Accessibility │
           └────────┬─────────┘  └──────┬───────────┘
                    │                   │
                    └─────────┬─────────┘
                              │
                    ┌─────────▼──────────┐
                    │  Azure Deployment  │
                    └─────────┬──────────┘
                              │
           ┌──────────────────┼──────────────────┐
           │                  │                  │
      ┌────▼────┐        ┌────▼────┐        ┌──▼───────┐
      │ Staging │        │   Prod  │        │   CDN    │
      │ Env     │        │   Env   │        │          │
      ├─────────┤        ├─────────┤        ├──────────┤
      │Web App  │        │Web App  │        │Azure CDN │
      │API App  │        │API App  │        │          │
      │Database │        │Database │        │          │
      │Redis    │        │Redis    │        │          │
      └────────┘        └────────┘        └──────────┘
```

## Data Flow Example: Speech Recognition

```
┌─────────────────────────────────────────────────────────────────┐
│                     Child records themselves                    │
│            saying a Tamil letter or word (Phaser.js)            │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
         ┌───────────────────────────┐
         │  Audio Waveform Display   │
         │  (Real-time visualization)│
         └────────────┬──────────────┘
                      │
                      ▼
        ┌──────────────────────────┐
        │  Upload WAV audio to API │
        │  POST /api/speech/validate
        └────────────┬─────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  NestJS Speech Service       │
        │  Processes audio file        │
        └────────────┬─────────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  Azure Speech Services API   │
        │  - Speech-to-text conversion │
        │  - Phonetic matching         │
        │  - Confidence scoring        │
        │  Response: JSON with results │
        └────────────┬─────────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  NestJS Validation Logic     │
        │  - Compare against target    │
        │  - Calculate accuracy score  │
        │  - Determine pass/fail       │
        │  - Calculate rewards         │
        └────────────┬─────────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  Save to PostgreSQL          │
        │  - Progress record           │
        │  - Accuracy score            │
        │  - Timestamp                 │
        └────────────┬─────────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  Return to Frontend          │
        │  {                           │
        │    accuracy: 85.5,           │
        │    passed: true,             │
        │    reward: {                 │
        │      coins: 10,              │
        │      points: 50              │
        │    }                         │
        │  }                           │
        └────────────┬─────────────────┘
                     │
                     ▼
        ┌──────────────────────────────┐
        │  Frontend Displays Result    │
        │  - Accuracy percentage       │
        │  - Pass/fail message         │
        │  - Coin reward animation     │
        │  - Celebration (if correct)  │
        └──────────────────────────────┘
```

## Development Workflow

```
Developer → Local Dev Environment → Feature Branch
                    ↓
            npm run dev (watches)
                    ↓
            Phaser.js Game Engine
            React Components
            TypeScript Type Checking
                    ↓
          npm run lint (ESLint)
          npm run format (Prettier)
                    ↓
            Create Pull Request
                    ↓
        GitHub Actions CI Pipeline
         ├─ npm run lint:check
         ├─ npm run test:unit
         ├─ npm run test:e2e
         ├─ npm run build
         └─ npm run type-check
                    ↓
          Code Review + Approval
                    ↓
            Merge to main branch
                    ↓
        GitHub Actions Deploy
         ├─ Build Docker images
         ├─ Push to Azure registry
         ├─ Deploy to staging
         ├─ Run smoke tests
         └─ Promote to production
                    ↓
        Monitor & Observe
         ├─ Application Insights
         ├─ Performance metrics
         ├─ Error tracking
         └─ User analytics
```

---

## Technology Integration Details

### Speech Recognition Flow
- **Input**: WAV audio (16-bit, 16kHz, mono)
- **Service**: Azure Cognitive Services Speech API
- **Language**: Tamil (ta-IN)
- **Processing**: < 1 second latency
- **Output**: Confidence score + phonetic breakdown

### State Management (Zustand)
- **User Store**: Authentication, profile data
- **Game Store**: Current level, lesson, gameplay state
- **Reward Store**: Coins, points, gems, streaks
- **Avatar Store**: Customization selections
- **Persistence**: localStorage + server sync

### Performance Optimizations
- **Code Splitting**: By level/game world
- **Image Optimization**: WebP format, lazy loading
- **API Caching**: React Query with 5-minute TTL
- **IndexedDB**: Offline lesson content
- **Service Worker**: PWA support
- **CDN**: Azure CDN for all media assets

---

This architecture ensures:
✅ Scalability across concurrent users
✅ Low latency for speech recognition
✅ Responsive mobile experience
✅ Offline capability via PWA
✅ COPPA compliance with minimal data collection
✅ Easy content management via admin CMS

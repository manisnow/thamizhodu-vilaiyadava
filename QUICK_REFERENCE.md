# Tamil World Game - Quick Reference Guide

## Project At A Glance

**Game**: Gamified Tamil language learning platform for children 4-10
**Platform**: Web (Next.js), Mobile (React Native), PWA
**Tech Stack**: Next.js 15, NestJS, PostgreSQL, Redis, Azure Speech Services
**Target MVP**: All 5 levels playable, speech recognition, rewards system, parent dashboard

---

## 5 Game Levels

| Level | Name | Age | Content | Activities | Duration |
|-------|------|-----|---------|------------|----------|
| 1 | Letter Garden | 4-6 | 30 Tamil letters | Hear & Repeat, Bubble Pop, Match Image, Flash Cards | 30-45 min |
| 2 | Word Forest | 5-7 | 50 beginner words | Word Building, Image Matching, Pronunciation Scoring | 45-60 min |
| 3 | Phrase Village | 6-8 | 40 phrases | Drag-Drop Ordering, Phrase Speaking, Image Matching | 60-90 min |
| 4 | Sentence City | 7-9 | 30 sentences | Sentence Speaking, Comprehension, Reading | 90-120 min |
| 5 | Story Kingdom | 8-10 | 10 stories | Story Listening, Sequencing, Retelling | 120-180 min |

---

## Core Gameplay Loop
**See → Listen → Speak → Validate → Reward → Progress → Unlock Content**

---

## Reward System

**Currencies**:
- **Coins**: Primary currency (avatar customization, rewards)
- **Points**: Progress/mastery tracking
- **Gems**: Premium rewards (special achievements)
- **Streaks**: Consecutive daily play bonus

**Achievement Badges**:
- Letter Master (complete Level 1)
- Word Explorer (complete Level 2)
- Sentence Hero (complete Level 4)
- Story Champion (complete Level 5)
- Daily Learner (7+ consecutive days)
- Perfect Speaker (100% accuracy)

---

## Speech Recognition

**Service**: Azure Speech Services
**Language**: Tamil (ta-IN)
**Accuracy Threshold**: 80% for pass
**Confidence Threshold**: 70%
**Feedback Speed**: < 1 second

---

## UI/UX Standards

✓ Kid-first design
✓ Touch targets 60px minimum
✓ Bright, engaging colors
✓ Animated mascot guidance
✓ Full audio guidance on all interactions
✓ COPPA compliant
✓ Responsive across all devices

---

## Parent Features

**Dashboard**:
- Progress overview by level
- Mastery reports (strengths/weaknesses)
- Learning time tracking
- Pronunciation accuracy trends
- Weekly and monthly summaries

---

## Security & Compliance

✓ COPPA compliant
✓ No third-party tracking
✓ Parental controls enforced
✓ Encrypted data transmission
✓ Secure authentication (JWT)
✓ No persistent user IDs in browser

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Initial load | < 2 seconds |
| Speech feedback | < 1 second |
| Mobile responsiveness | Full support |
| PWA offline support | Yes |

---

## MVP Acceptance Criteria

- [ ] All 5 levels playable end-to-end
- [ ] User progress persisted across sessions
- [ ] Reward system functional (coins, points, badges)
- [ ] Speech validation working for all activities
- [ ] Mobile responsive across all screen sizes
- [ ] Parent dashboard operational
- [ ] Admin CMS for content management
- [ ] CI/CD pipeline with GitHub Actions
- [ ] Azure deployment ready

---

## Development Phases

### Phase 1: Core Foundation (Weeks 1-4)
- Project setup (monorepo with Nx/Turborepo)
- Database schema & migrations
- Backend APIs (auth, lessons, progress)
- Frontend navigation shell
- Level 1 prototype

### Phase 2: Content Expansion (Weeks 5-8)
- Levels 2-5 implementation
- Avatar system
- Reward engine
- Achievement system

### Phase 3: Advanced Features (Weeks 9-12)
- Parent dashboard
- Admin CMS
- Analytics integration
- Performance optimization

### Phase 4: Quality & Launch (Weeks 13-16)
- Comprehensive testing (unit, E2E, accessibility)
- Mobile optimization
- COPPA compliance review
- Production deployment

---

## Key Files

- `IMPLEMENTATION_PLAN.md` - Detailed implementation roadmap
- `TECHNICAL_SPECIFICATION.md` - Database schema, APIs, data types
- `FEATURES_SPECIFICATION.md` - Complete level specifications, game mechanics

---

## Getting Started

```bash
# 1. Initialize monorepo
npm install -g turbo
npx create-turbo@latest tamil-world-game

# 2. Set up environment
cp .env.example .env
npm install

# 3. Create database
npm run db:migrate

# 4. Start development
npm run dev

# 5. Access at http://localhost:3000
```

---

## Important Contacts & Resources

- **Azure Speech Services Docs**: https://learn.microsoft.com/en-us/azure/cognitive-services/speech-service/
- **Phaser.js Game Framework**: https://phaser.io/
- **COPPA Compliance Guide**: https://www.ftc.gov/business-guidance/resources/coppa-compliance-guide-business

---

## Next Steps

1. **Week 1**: Initialize project structure, set up environment
2. **Week 2**: Create database schema, implement auth APIs
3. **Week 3**: Develop Level 1 prototype
4. **Week 4**: Integrate speech recognition, deploy to staging


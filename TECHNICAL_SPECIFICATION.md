# Tamil World - Technical Specification

## 1. Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  parent_id UUID REFERENCES users(id),
  age INT,
  is_parent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Profiles Table
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  avatar_name VARCHAR(255),
  current_level INT DEFAULT 1,
  total_coins INT DEFAULT 0,
  total_points INT DEFAULT 0,
  total_gems INT DEFAULT 0,
  current_streak INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Lessons Table
```sql
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level INT NOT NULL,
  category VARCHAR(255),
  title VARCHAR(255) NOT NULL,
  content JSONB NOT NULL,
  image_url VARCHAR(255),
  audio_url VARCHAR(255),
  speech_target VARCHAR(255),
  difficulty_score FLOAT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Progress Table
```sql
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id),
  level INT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  attempts INT DEFAULT 0,
  best_score FLOAT,
  pronunciation_accuracy FLOAT,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Achievements Table
```sql
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_type VARCHAR(255) NOT NULL,
  earned_at TIMESTAMP DEFAULT NOW()
);
```

### Avatars Table
```sql
CREATE TABLE avatars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  base_avatar VARCHAR(255),
  outfit VARCHAR(255),
  accessories JSONB,
  pets JSONB,
  theme VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Rewards Table
```sql
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reward_type VARCHAR(50) NOT NULL,
  amount INT NOT NULL,
  source VARCHAR(255),
  claimed_at TIMESTAMP DEFAULT NOW()
);
```

### Sessions Table
```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  started_at TIMESTAMP DEFAULT NOW(),
  ended_at TIMESTAMP,
  total_duration_ms INT,
  lessons_completed INT DEFAULT 0
);
```

### Analytics Events Table
```sql
CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_type VARCHAR(255) NOT NULL,
  event_data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 2. Backend API Specification

### Authentication Endpoints

#### POST /api/auth/register
Register a new child user with parent account linking.

**Request**:
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "age": "number",
  "parent_email": "string (optional)"
}
```

**Response** (201):
```json
{
  "id": "uuid",
  "username": "string",
  "email": "string",
  "token": "jwt"
}
```

#### POST /api/auth/login
Authenticate user and return JWT token.

**Request**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response** (200):
```json
{
  "token": "jwt",
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string"
  }
}
```

#### POST /api/auth/refresh
Refresh JWT token.

**Response** (200):
```json
{
  "token": "jwt"
}
```

---

### Lesson Endpoints

#### GET /api/lessons/:level
Get all lessons for a specific level.

**Response** (200):
```json
{
  "lessons": [
    {
      "id": "uuid",
      "level": 1,
      "title": "Letter अ",
      "content": {
        "type": "letter",
        "character": "अ",
        "pronunciation": "string"
      },
      "image_url": "string",
      "audio_url": "string"
    }
  ]
}
```

#### GET /api/lessons/:id
Get specific lesson details.

**Response** (200):
```json
{
  "id": "uuid",
  "level": 1,
  "title": "Letter अ",
  "content": { ... },
  "speech_target": "string"
}
```

#### GET /api/lessons/unlocked
Get lessons unlocked for current user.

**Response** (200):
```json
{
  "unlockedLessons": ["uuid", "uuid", ...],
  "currentLevel": 1
}
```

---

### Progress Endpoints

#### POST /api/progress/lesson/:lessonId/attempt
Record lesson attempt and validate pronunciation.

**Request**:
```json
{
  "audio": "base64_encoded_audio",
  "attempt_number": 1
}
```

**Response** (200):
```json
{
  "lesson_id": "uuid",
  "accuracy_score": 85.5,
  "passed": true,
  "reward": {
    "points": 50,
    "coins": 10
  }
}
```

#### GET /api/progress/:userId
Get user's overall progress.

**Response** (200):
```json
{
  "current_level": 2,
  "lessons_completed": 15,
  "total_points": 500,
  "total_coins": 100,
  "accuracy_average": 82.3
}
```

#### GET /api/progress/:userId/level/:level
Get progress for specific level.

**Response** (200):
```json
{
  "level": 1,
  "lessons_completed": 15,
  "lessons_total": 30,
  "accuracy_average": 82.3,
  "time_spent_ms": 3600000,
  "completion_percentage": 50
}
```

---

### Avatar Endpoints

#### GET /api/avatar/:userId
Get user's avatar configuration.

**Response** (200):
```json
{
  "base_avatar": "character_1",
  "outfit": "outfit_1",
  "accessories": ["hat_1", "shoes_1"],
  "pets": ["pet_1"],
  "theme": "garden"
}
```

#### PUT /api/avatar/:userId
Update avatar configuration.

**Request**:
```json
{
  "outfit": "outfit_2",
  "accessories": ["hat_2"],
  "pets": ["pet_2"]
}
```

**Response** (200):
```json
{
  "success": true,
  "avatar": { ... }
}
```

---

### Rewards Endpoints

#### GET /api/rewards/:userId
Get user's reward inventory.

**Response** (200):
```json
{
  "coins": 100,
  "points": 500,
  "gems": 25,
  "streak": 5,
  "unclaimedRewards": [
    {
      "id": "uuid",
      "type": "badge",
      "name": "Letter Master",
      "earned_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### POST /api/rewards/:userId/claim
Claim earned rewards.

**Request**:
```json
{
  "reward_id": "uuid"
}
```

**Response** (200):
```json
{
  "success": true,
  "inventory": { ... }
}
```

---

### Achievement Endpoints

#### GET /api/achievements/:userId
Get user's achievements.

**Response** (200):
```json
{
  "achievements": [
    {
      "type": "letter_master",
      "earned_at": "2024-01-15T10:30:00Z",
      "description": "Complete all Level 1 letters"
    }
  ]
}
```

#### POST /api/achievements/:userId/unlock
Unlock achievement (triggered by game logic).

**Request**:
```json
{
  "achievement_type": "letter_master"
}
```

**Response** (200):
```json
{
  "success": true,
  "achievement": { ... }
}
```

---

### Parent Dashboard Endpoints

#### GET /api/parent/children/:parentId
Get list of children linked to parent.

**Response** (200):
```json
{
  "children": [
    {
      "user_id": "uuid",
      "username": "string",
      "current_level": 1,
      "total_time_ms": 3600000
    }
  ]
}
```

#### GET /api/parent/progress/:childId
Get detailed progress for child.

**Response** (200):
```json
{
  "child_id": "uuid",
  "current_level": 2,
  "lessons_completed": 15,
  "accuracy_trends": [82, 84, 85, 87, 88],
  "time_spent": {
    "this_week": 7200000,
    "this_month": 36000000
  },
  "strengths": ["vowels", "simple_words"],
  "weaknesses": ["consonant_clusters"]
}
```

#### GET /api/parent/mastery/:childId/:level
Get mastery report for specific level.

**Response** (200):
```json
{
  "level": 1,
  "mastery_percentage": 85,
  "lessons": [
    {
      "lesson_id": "uuid",
      "title": "Letter अ",
      "attempts": 3,
      "best_score": 92,
      "mastered": true
    }
  ]
}
```

---

### Speech Recognition Endpoints

#### POST /api/speech/validate
Validate pronunciation against target.

**Request**:
```json
{
  "audio": "base64_encoded_audio",
  "target_text": "string",
  "lesson_id": "uuid"
}
```

**Response** (200):
```json
{
  "confidence": 0.92,
  "accuracy": 85.5,
  "passed": true,
  "feedback": "Great pronunciation!"
}
```

---

## 3. Frontend Component Architecture

### Page Structure

```
pages/
├── index.tsx               # Home page
├── play.tsx               # Level selection
├── worlds.tsx             # World overview
├── game/
│   ├── [levelId].tsx      # Level gameplay
│   └── lesson/
│       └── [lessonId].tsx # Individual lesson
├── avatar.tsx             # Avatar customization
├── achievements.tsx       # Achievements display
├── rewards.tsx            # Rewards inventory
├── parent-dashboard.tsx   # Parent progress view
└── settings.tsx           # User settings
```

### Game Components

#### GameEngine (Phaser.js Integration)
- Level rendering
- Activity state management
- Animation orchestration
- Input handling (touch, speech)

#### SpeechRecognizer
- Audio capture
- Real-time waveform display
- Feedback display
- Retry logic

#### AvatarDisplay
- Character rendering
- Outfit/accessory rendering
- Animation controller

#### RewardDisplay
- Coin/point animation
- Badge pop-ups
- Streak display

---

## 4. State Management (Zustand)

### Store Structure

```typescript
// userStore.ts
interface UserState {
  user: User | null;
  profile: Profile | null;
  setUser: (user: User) => void;
  setProfile: (profile: Profile) => void;
}

// gameStore.ts
interface GameState {
  currentLevel: number;
  currentLesson: Lesson | null;
  isPlaying: boolean;
  startLesson: (lesson: Lesson) => void;
  endLesson: () => void;
}

// rewardStore.ts
interface RewardState {
  coins: number;
  points: number;
  gems: number;
  streak: number;
  addCoins: (amount: number) => void;
  addPoints: (amount: number) => void;
}

// avatarStore.ts
interface AvatarState {
  avatarConfig: AvatarConfig;
  updateAvatar: (config: Partial<AvatarConfig>) => void;
}
```

---

## 5. Data Types (TypeScript)

```typescript
// User Types
interface User {
  id: string;
  username: string;
  email: string;
  age: number;
  parentId?: string;
  createdAt: Date;
}

interface Profile {
  userId: string;
  avatarName: string;
  currentLevel: number;
  totalCoins: number;
  totalPoints: number;
  currentStreak: number;
}

// Lesson Types
interface Lesson {
  id: string;
  level: number;
  title: string;
  content: LessonContent;
  imageUrl: string;
  audioUrl: string;
  speechTarget: string;
  difficultyScore: number;
}

type LessonContent = 
  | LetterContent
  | WordContent
  | PhraseContent
  | SentenceContent
  | StoryContent;

interface LetterContent {
  type: 'letter';
  character: string;
  pronunciation: string;
}

interface WordContent {
  type: 'word';
  word: string;
  meaning: string;
  pronunciation: string;
}

// Progress Types
interface Progress {
  userId: string;
  lessonId: string;
  level: number;
  completed: boolean;
  attempts: number;
  bestScore: number;
  pronunciationAccuracy: number;
  completedAt?: Date;
}

// Reward Types
interface Reward {
  id: string;
  userId: string;
  rewardType: 'coin' | 'point' | 'gem' | 'badge';
  amount: number;
  source: string;
  claimedAt: Date;
}

interface Achievement {
  type: string;
  earnedAt: Date;
  description: string;
}

// Speech Types
interface SpeechValidationResult {
  confidence: number;
  accuracy: number;
  passed: boolean;
  feedback: string;
}
```

---

## 6. External Service Integration

### Azure Speech Services
- SDK: `@microsoft/cognitiveservices-speech-sdk`
- Configuration:
  - Language: Tamil (ta-IN)
  - Format: WAV (16-bit, 16kHz)
  - Confidence threshold: 0.7
  - Phonetic matching enabled

### Azure Storage
- Asset storage for images, audio, videos
- CDN delivery for optimal performance

### Redis
- Session caching
- Real-time progress updates
- Leaderboard data

---

## 7. Performance Optimization

### Frontend
- Code splitting by level/world
- Image optimization (WebP, lazy loading)
- Service Worker for offline support
- IndexedDB for local progress caching

### Backend
- Database query optimization with indexes
- API response pagination
- Caching strategy for lessons
- Connection pooling

---

## 8. Security Considerations

### COPPA Compliance
- No third-party tracking
- No persistent user identifiers in browser storage
- Parent verification for account creation
- Parental controls for feature access

### Data Protection
- Passwords hashed with bcrypt
- JWT tokens with expiration
- HTTPS-only communication
- Rate limiting on authentication endpoints

### Content Filtering
- Age-appropriate content only
- Input validation on all endpoints
- SQL injection prevention

---

## 9. Analytics Events

```json
{
  "lesson_started": {
    "user_id": "uuid",
    "lesson_id": "uuid",
    "level": 1,
    "timestamp": "ISO8601"
  },
  "lesson_completed": {
    "user_id": "uuid",
    "lesson_id": "uuid",
    "level": 1,
    "attempts": 2,
    "accuracy": 85.5,
    "time_spent_ms": 120000,
    "timestamp": "ISO8601"
  },
  "pronunciation_success": {
    "user_id": "uuid",
    "lesson_id": "uuid",
    "confidence": 0.92,
    "accuracy": 85.5,
    "timestamp": "ISO8601"
  },
  "reward_claimed": {
    "user_id": "uuid",
    "reward_type": "badge",
    "reward_name": "Letter Master",
    "timestamp": "ISO8601"
  },
  "level_unlocked": {
    "user_id": "uuid",
    "level": 2,
    "timestamp": "ISO8601"
  }
}
```


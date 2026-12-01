# Tamil World - Features Specification

## Level 1: Letter Garden - Full Specification

### Overview
Target: Children ages 4-6
Duration: 30-45 minutes to complete
Content: 30 Tamil letters (12 vowels + 18 consonants)

### Tamil Alphabet Content

#### Vowels (12)
| Letter | Tamil | English Name | Pronunciation |
|--------|-------|--------------|-----------------|
| அ | அ | A | "ah" |
| ஆ | ஆ | Aa | "aah" |
| இ | இ | I | "ih" |
| ஈ | ஈ | Ii | "ee" |
| உ | உ | U | "uh" |
| ஊ | ஊ | Uu | "oo" |
| எ | எ | E | "eh" |
| ஏ | ஏ | Ee | "ay" |
| ஐ | ஐ | Ai | "eye" |
| ஒ | ஒ | O | "oh" |
| ஓ | ஓ | Oo | "oh" |
| ஔ | ஔ | Au | "ow" |

#### Consonants (18)
| Letter | Tamil | English Name | Pronunciation |
|--------|-------|--------------|-----------------|
| க | க | Ka | "kah" |
| ங | ங | Nga | "nga" |
| ச | ச | Cha | "cha" |
| ஞ | ஞ | Nja | "nya" |
| ட | ட | Ta | "tah" |
| ண | ண | Na | "nah" |
| த | த | Tha | "tha" |
| ந | ந | Na | "nah" |
| ப | ப | Pa | "pah" |
| ம | ம | Ma | "mah" |
| ய | ய | Ya | "yah" |
| ர | ர | Ra | "rah" |
| ல | ல | La | "lah" |
| வ | வ | Va | "vah" |
| ழ | ழ | Zha | "zha" |
| ள | ள | Lla | "llah" |
| ற | ற | Rra | "rah" |
| ன | ன | Na | "nah" |

### Game Activities

#### Activity 1: Hear & Repeat
**Objective**: Listen to letter pronunciation and repeat

**Gameplay Flow**:
1. Letter appears on screen with animation
2. Mascot pronounces letter with audio
3. Visual waveform animation during pronunciation
4. Child is prompted to repeat ("Your turn!")
5. Speech recognition processes child's audio
6. Real-time waveform display while recording
7. Accuracy feedback displayed

**UI Elements**:
- Large letter display (150x150px minimum)
- Animated mascot with mouth movement
- Record button (play/stop states)
- Accuracy percentage
- Retry button (max 3 attempts per letter)

**Scoring**:
- 80%+ accuracy: 10 coins, 50 points
- 70-79% accuracy: 5 coins, 25 points
- Below 70%: 0 coins, 10 points (but can retry)

**Speech Validation**:
- Azure Speech Services with Tamil language model
- Phonetic matching for letter pronunciation
- Confidence threshold: 70%
- Accepts phonetic variations

#### Activity 2: Bubble Pop
**Objective**: Burst bubbles by speaking the correct letter

**Gameplay Flow**:
1. Screen displays 3-5 bubbles with Tamil letters
2. Mascot prompts: "Pop the bubble with letter அ!"
3. Child records their pronunciation
4. Matching bubble pops with particle effects
5. Non-matching bubbles shake/wobble
6. 3-4 rounds per session

**UI Elements**:
- Colorful bubbles (minimum 80px diameter)
- Particle effects on pop
- Score counter (top-right)
- Combo indicator

**Scoring**:
- Correct on first try: 15 coins, 75 points
- Correct on second try: 10 coins, 50 points
- Correct on third try: 5 coins, 25 points
- Incorrect after 3 tries: 0 coins, 0 points

#### Activity 3: Match Image
**Objective**: Match letter to corresponding image

**Gameplay Flow**:
1. Letter displayed in center
2. Four images shown (one matching letter, three decoys)
3. Child taps correct image
4. Feedback: "Correct! This is an apple, which starts with அ"
5. Progress through 5-6 sets

**UI Elements**:
- Large letter (150px)
- Four image boxes (100x100px minimum)
- Highlight on selection
- Feedback message

**Scoring**:
- Correct: 10 coins, 50 points
- Incorrect: -5 coins, 0 points (can try again)

#### Activity 4: Flash Cards
**Objective**: Quick letter recognition and pronunciation

**Gameplay Flow**:
1. Flash card shows letter for 1 second
2. Card flips to show image
3. Child must name the letter or repeat pronunciation
4. Slide through 5-10 cards
5. Completion shows speed stats

**UI Elements**:
- Large flashcard (200x200px)
- Flip animation
- Timer display
- Completion score

**Scoring**:
- Instant recognition (< 0.5s): 15 coins, 75 points
- Quick recognition (< 1s): 10 coins, 50 points
- Slower recognition (1-2s): 5 coins, 25 points
- Late recognition (> 2s): 0 coins, 10 points

---

## Level 2: Word Forest - Full Specification

### Overview
Target: Children ages 5-7
Prerequisites: Level 1 completion (80% mastery)
Duration: 45-60 minutes to complete
Content: 50 beginner Tamil words

### Word Categories

#### Fruits & Food (10 words)
- மாம்பழம் (Mango)
- வாழைப்பழம் (Banana)
- ஆப்பிள் (Apple)
- திராட்சை (Grape)
- ஆரஞ்சு (Orange)

#### Animals (10 words)
- நாய் (Dog)
- பூனை (Cat)
- மான் (Deer)
- யானை (Elephant)
- சிங்கம் (Lion)

#### Family (10 words)
- அப்பா (Father)
- அம்மா (Mother)
- சகோதரர் (Brother)
- சகோதரி (Sister)
- பாட்டி (Grandmother)

#### Colors (10 words)
- சிவப்பு (Red)
- பச்சை (Green)
- நீல (Blue)
- மஞ்சள் (Yellow)
- வெள்ளை (White)

### Game Activities

#### Activity 1: Word Building
**Objective**: Select letters to build a word

**Gameplay Flow**:
1. Word shown as image with audio pronunciation
2. Letters displayed scrambled at bottom
3. Child drags/taps letters to build word
4. Autocorrect highlights correct placement
5. Word validated on completion
6. 5-6 words per session

**UI Elements**:
- Large image (150x150px)
- Letter tiles (60x60px minimum)
- Drop zones for letter placement
- Animation for correct/incorrect placement

**Scoring**:
- Correct on first try: 20 coins, 100 points
- After 1 hint: 15 coins, 75 points
- After 2 hints: 10 coins, 50 points

#### Activity 2: Image Matching
**Objective**: Match word to corresponding image

**Gameplay Flow**:
1. Word displayed in Tamil script
2. Audio pronunciation plays
3. Four images shown
4. Child taps matching image
5. Visual feedback and celebration
6. 6-8 matches per session

**UI Elements**:
- Large word display (140pt font)
- Four image boxes (120x120px minimum)
- Speaker icon for audio replay

**Scoring**:
- Correct on first try: 15 coins, 75 points
- Correct on second try: 10 coins, 50 points
- Incorrect after 2 tries: 0 coins, 0 points

#### Activity 3: Pronunciation Scoring
**Objective**: Speak words and receive pronunciation feedback

**Gameplay Flow**:
1. Word displayed with image
2. Mascot pronounces word
3. Child records pronunciation
4. Accuracy score displayed with visual bars
5. Feedback comment (e.g., "Great! Try softer on the 'da'")
6. 5-6 words per session

**UI Elements**:
- Large word (120pt font)
- Accuracy meter (visual bars)
- Phonetic breakdown on tap
- Retry button

**Scoring**:
- 85%+ accuracy: 15 coins, 75 points
- 75-84% accuracy: 10 coins, 50 points
- 65-74% accuracy: 5 coins, 25 points
- Below 65%: 0 coins, 10 points

---

## Level 3: Phrase Village - Full Specification

### Overview
Target: Children ages 6-8
Prerequisites: Level 2 completion (80% mastery)
Duration: 60-90 minutes to complete
Content: 40 two-to-three word phrases

### Phrase Categories

#### Greetings & Polite Phrases
- வணக்கம் (Hello)
- நன்றி (Thank you)
- தயவு செய்து (Please)
- சொரியேன் (Sorry)

#### Common Sentences
- என் பெயர் [Name] (My name is [Name])
- உனக்கு எப்படி இருக்கிறது (How are you?)
- என்னுடைய வீடு பெரியது (My house is big)

### Game Activities

#### Activity 1: Drag-Drop Ordering
**Objective**: Arrange words to form correct phrase

**Gameplay Flow**:
1. Phrase shown as image/video
2. Individual word cards displayed scrambled
3. Child drags words to correct order
4. Real-time validation
5. Animated celebration on completion
6. 5-6 phrases per session

**UI Elements**:
- Reference image/video (150x150px)
- Word tiles (variable width, 50px height)
- Drop zones with visual guides
- Completion animation

**Scoring**:
- Correct on first try: 25 coins, 125 points
- After 1 hint: 20 coins, 100 points
- After 2 hints: 15 coins, 75 points

#### Activity 2: Phrase Speaking
**Objective**: Speak phrases with correct pronunciation and intonation

**Gameplay Flow**:
1. Phrase displayed with animation
2. Mascot pronounces phrase naturally
3. Child records pronunciation
4. Word-by-word accuracy breakdown displayed
5. Overall fluency score shown
6. 5-6 phrases per session

**UI Elements**:
- Large phrase display (100pt font)
- Word-by-word accuracy bars
- Overall fluency score
- Waveform visualization during recording

**Scoring**:
- 85%+ accuracy & good fluency: 20 coins, 100 points
- 75-84% accuracy: 15 coins, 75 points
- 65-74% accuracy: 10 coins, 50 points

#### Activity 3: Phrase-Image Matching
**Objective**: Match phrase to scene or image

**Gameplay Flow**:
1. Phrase read by mascot
2. Four scene images displayed
3. Child selects matching scene
4. Scenario context provided
5. 6-8 matches per session

**UI Elements**:
- Speaker icon for audio replay
- Four scene images (120x120px minimum)
- Context description on tap

**Scoring**:
- Correct on first try: 15 coins, 75 points
- Correct on second try: 10 coins, 50 points

---

## Level 4: Sentence City - Full Specification

### Overview
Target: Children ages 7-9
Prerequisites: Level 3 completion (80% mastery)
Duration: 90-120 minutes to complete
Content: 30 four-to-ten word sentences

### Sentence Categories

#### Declarative Sentences
- வெயில் அழகாக உள்ளது (The sun is beautiful)
- நான் பள்ளியில் படிக்கிறேன் (I study in school)

#### Interrogative Sentences
- உனக்கு என்ன பெயர்? (What is your name?)
- இது எங்கே உள்ளது? (Where is this?)

#### Imperative Sentences
- என்னை உதவ வேண்டும் (Help me please)
- இந்த புத்தகம் படி (Read this book)

### Game Activities

#### Activity 1: Sentence Speaking
**Objective**: Speak sentences with fluency, pronunciation, and confidence

**Gameplay Flow**:
1. Sentence displayed (Tamil script + English translation)
2. Mascot models pronunciation with natural intonation
3. Child records sentence
4. Multi-dimensional scoring displayed:
   - Pronunciation accuracy (90%)
   - Fluency score (Smooth/Choppy/Excellent)
   - Confidence level (Hesitant/Moderate/Confident)
   - Pacing (too fast/good/too slow)
5. Word-by-word breakdown on tap
6. 4-5 sentences per session

**UI Elements**:
- Large sentence (80pt font)
- Multi-dimensional scoring display
- Word-by-word accuracy visualization
- Speaker icon for replay

**Scoring**:
- Perfect (all metrics 90%+): 30 coins, 150 points
- Excellent (most 85%+): 25 coins, 125 points
- Good (most 75%+): 20 coins, 100 points
- Fair (most 65%+): 10 coins, 50 points

#### Activity 2: Sentence Reading & Comprehension
**Objective**: Read sentences and answer comprehension questions

**Gameplay Flow**:
1. Sentence displayed and audio narration
2. Visual story context provided
3. Child records themselves reading sentence
4. Comprehension question asked with multiple choice
5. 3-4 sentences per session

**UI Elements**:
- Large sentence display
- Context illustration (200x150px)
- Multiple choice buttons (60px height minimum)
- Feedback message

**Scoring**:
- Correct pronunciation + correct answer: 25 coins, 125 points
- Correct answer, pronunciation needs work: 15 coins, 75 points

---

## Level 5: Story Kingdom - Full Specification

### Overview
Target: Children ages 8-10
Prerequisites: Level 4 completion (80% mastery)
Duration: 120-180 minutes to complete
Content: 10 short Tamil stories (2-3 minutes each)

### Story Examples

#### Story 1: The Curious Crow
- 150-200 words in Tamil
- Themes: Curiosity, Learning
- Characters: Crow, other animals

#### Story 2: The Helpful Friend
- 150-200 words in Tamil
- Themes: Friendship, Helping others
- Characters: Child, friend

### Story Activities

#### Activity 1: Story Listening & Comprehension
**Objective**: Listen to story and answer comprehension questions

**Gameplay Flow**:
1. Story introduction with illustrations
2. Story narrated (2-3 minutes) with text display
3. Animated illustrations accompanying narration
4. 3-5 comprehension questions after story
5. Multiple choice answers
6. Progress through 10 stories

**UI Elements**:
- Full-screen illustrations (animation)
- Text display during narration
- Multiple choice buttons (70px height)
- Progress indicator

**Scoring**:
- 100% correct answers: 50 coins, 250 points
- 80% correct: 40 coins, 200 points
- 60% correct: 30 coins, 150 points

#### Activity 2: Story Sequencing
**Objective**: Arrange story scenes in correct order

**Gameplay Flow**:
1. Story scenes presented out of order
2. Scene cards displayed (each with image + caption)
3. Child drags to arrange chronologically
4. Completion validated with animation
5. 2 stories per session

**UI Elements**:
- Scene cards (120x150px with thumbnails)
- Numerical ordering display
- Drag-drop zones

**Scoring**:
- Perfect order on first try: 30 coins, 150 points
- After 1 hint: 25 coins, 125 points
- After 2 hints: 20 coins, 100 points

#### Activity 3: Story Retelling
**Objective**: Retell story key points using spoken language

**Gameplay Flow**:
1. Story previously read presented with key scenes
2. Child records themselves retelling key events
3. AI analyzes content coverage and pronunciation
4. Comparison with ideal retelling
5. Feedback provided

**UI Elements**:
- Story scene gallery (4-6 scenes)
- Recording interface
- Coverage analysis visualization
- Detailed feedback

**Scoring**:
- 90%+ coverage, 85%+ pronunciation: 40 coins, 200 points
- 80%+ coverage, 75%+ pronunciation: 30 coins, 150 points
- 70%+ coverage, 65%+ pronunciation: 20 coins, 100 points

---

## Cross-Level Features

### Mascot & Avatar System

#### Mascot Characters (3 options)
1. **Tamizh Tiger** - Playful, encouraging
2. **Rainbow Parrot** - Enthusiastic, celebrates progress
3. **Wise Elephant** - Patient, provides detailed guidance

#### Avatar System
**Customization Options**:
- Base characters: 5 options
- Outfits: 20+ unlockable
- Accessories: Hats, glasses, jewelry (30+ items)
- Pets: 15+ companion animals
- Themes: Home background themes (10+ options)

**Unlock Mechanism**:
- Level 1 completion: Base character + 2 outfits
- Level 2 completion: Accessories unlock
- Level 3 completion: Pets unlock
- Level 4 completion: Theme customization
- Level 5 completion: Premium outfit pack

### Reward Display Animations

#### Coin Reward
- 3D coin flip animation
- Number increases with digit animation
- "+" indicator with number
- Coin accumulation sound effect

#### Point Display
- Text "POINTS +" with number
- Fireworks background effect
- Number scales up briefly

#### Gem Achievement
- Sparkle animation
- "GEM EARNED" banner
- Special sound effect

#### Achievement Badge
- Badge pop-up animation
- Achievement name and description
- Confetti effect
- Addition to trophy case

### Daily Streak System

**Mechanics**:
- Tracks consecutive days with any activity completion
- Resets on missed day
- Bonus rewards for 3, 7, 14, 30 day streaks
- Visual indicator with flame icon
- Countdown timer to midnight

**Bonuses**:
- 3-day streak: 25 coins, 25% XP bonus
- 7-day streak: 50 coins, 50% XP bonus
- 14-day streak: 100 coins, 75% XP bonus
- 30-day streak: 200 coins + special badge

---

## Difficulty & Progression

### Adaptive Difficulty
- Accuracy scores tracked across all activities
- Automatic difficulty adjustment:
  - 85%+ avg: Increase difficulty next session
  - 65-84% avg: Maintain current difficulty
  - Below 65%: Decrease difficulty, offer review

### Mastery System
- Complete mastery: 90%+ accuracy across all activities for level
- Partial mastery: 80-89% accuracy
- In progress: 70-79% accuracy
- Just started: Below 70% accuracy

### Spaced Repetition
- Difficult items shown more frequently
- Completed items appear in review sessions
- Weekly review of Level 1-2 content
- Monthly review of earlier levels


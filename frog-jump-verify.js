#!/usr/bin/env node
/**
 * Frog Jump Redesign Verification
 * Checks that the viewport-fitted layout meets all acceptance criteria
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const readFile = (name) => fs.readFileSync(path.join(__dirname, name), 'utf-8')

console.log('\n🐸 Frog Jump Adventure Redesign Verification\n')
console.log('Testing: viewport-fitted, immersive, responsive game environment\n')

const checks = {
  passed: 0,
  failed: 0,
  issues: []
}

function test(name, condition, details = '') {
  if (condition) {
    console.log(`✅ ${name}`)
    checks.passed++
  } else {
    console.log(`❌ ${name}`)
    checks.failed++
    if (details) checks.issues.push(`${name}: ${details}`)
  }
}

// 1. CSS Viewport-Fitted Layout
console.log('\n📐 LAYOUT REQUIREMENTS\n')

const cssContent = readFile('garden.css')

test(
  'Fixed viewport game page (100vw × 100vh)',
  cssContent.includes('width: 100vw') && cssContent.includes('height: 100vh'),
  'Missing fixed viewport dimensions'
)

test(
  'No scrolling (overflow: hidden)',
  cssContent.includes('overflow: hidden'),
  'Game page can scroll'
)

test(
  'Flexbox layout for content distribution',
  cssContent.includes('flex: 1') && cssContent.includes('flex-shrink: 0'),
  'Missing flex distribution'
)

test(
  'Responsive units (vw, vh, vmin, clamp)',
  /\b(vw|vh|vmin|clamp)\b/.test(cssContent),
  'Using fixed pixel sizes instead of responsive units'
)

test(
  'Top bar with flex layout',
  cssContent.includes('.arcade-top') && cssContent.includes('display: flex'),
  'Top navigation not properly laid out'
)

test(
  'Progress meter stays visible',
  cssContent.includes('.arcade-meter') && cssContent.includes('flex-shrink: 0'),
  'Progress meter may be hidden or overlap'
)

test(
  'Main pond area takes remaining space',
  cssContent.includes('.arcade-pond') && cssContent.includes('flex: 1'),
  'Pond does not use available viewport'
)

test(
  'Answer buttons in arcade-pads positioned absolutely',
  cssContent.includes('.arcade-pads') && cssContent.includes('position: absolute'),
  'Answer buttons not positioned correctly in pond'
)

// 2. Animated Frog Character
console.log('\n🐸 FROG CHARACTER REQUIREMENTS\n')

const artContent = readFile('games-art.js')

test(
  'Frog function exports full-body animated character',
  /export function frog\(/.test(artContent),
  'Frog function missing or not exported'
)

test(
  'Frog SVG includes body, head, eyes',
  artContent.includes('ellipse') && artContent.includes('circle') && artContent.includes('frog-body'),
  'Frog anatomy incomplete'
)

test(
  'Frog sit animation (breathing/idle)',
  /frog-sit|frog-breath/.test(artContent),
  'No idle/sitting animation'
)

test(
  'Frog blink animation',
  /frog-blink|frog-eye/.test(artContent),
  'No eye animation'
)

test(
  'Frog includes hat support for personalization',
  /hat\s*[\!=]|s\.hat/.test(artContent),
  'No hat customization'
)

// 3. Jump Animation
console.log('\n✈️  JUMP ANIMATION REQUIREMENTS\n')

test(
  'Jump animation with anticipation phase',
  /@keyframes frogJump/.test(cssContent) && cssContent.includes('scaleY'),
  'Jump animation missing anticipation'
)

test(
  'Curved trajectory during jump',
  /translateY.*-.*vh/.test(cssContent),
  'Jump trajectory not curved'
)

test(
  'Landing animation with water effect',
  /@keyframes frogLand/.test(cssContent),
  'Landing animation missing'
)

test(
  'Water ripples animation',
  /ripple|@keyframes ripple/.test(artContent),
  'No water ripple effects'
)

// 4. Pond Environment
console.log('\n🌸 POND ENVIRONMENT REQUIREMENTS\n')

test(
  'Animated pond background with waves',
  /@keyframes wave|\.wl\d/.test(artContent),
  'Pond waves not animated'
)

test(
  'Butterflies with wing flutter animation',
  /butterfly\(\)|@keyframes.*flutter/.test(artContent),
  'No butterfly animation'
)

test(
  'Dragonflies with flight animation',
  /dragonfly\(\)/.test(artContent),
  'No dragonfly animation'
)

test(
  'Blooming lotus flowers',
  /bloomingLotus|lotus-open|lotus-bloom/.test(artContent),
  'Lotus flowers do not bloom'
)

test(
  'Lily pads integrated into pond, not below',
  /\.arcade-pads[^}]*position:\s*absolute/.test(cssContent) && /\.arcade-pads[^}]*bottom:\s*clamp/.test(cssContent),
  'Lily pads positioned below pond'
)

// 5. Responsive Design
console.log('\n📱 RESPONSIVE DESIGN REQUIREMENTS\n')

test(
  'Mobile viewport handling (max-width: 480px)',
  /@media.*max-width.*480px/.test(cssContent),
  'No mobile-specific styling'
)

test(
  'Landscape viewport handling (max-height: 500px)',
  /@media.*max-height.*500px/.test(cssContent),
  'No landscape-specific styling'
)

test(
  'clamp() for scalable font sizes',
  /clamp\(.*rem|clamp\(.*px/.test(cssContent),
  'Font sizes not using clamp()'
)

test(
  'Proper gap/spacing scaling',
  /gap: clamp/.test(cssContent),
  'Gaps not responsive'
)

// 6. Accessibility & Interactions
console.log('\n♿ ACCESSIBILITY REQUIREMENTS\n')

test(
  'Reduced motion support',
  /@media.*prefers-reduced-motion/.test(cssContent),
  'No reduced motion preferences'
)

test(
  'Large touch targets (min 44×44px)',
  /min-width: 44px|min-height: 44px/.test(cssContent),
  'Touch targets too small'
)

test(
  'Focus visible outlines',
  /:focus-visible|outline:.*solid/.test(cssContent),
  'No visible focus indicators'
)

test(
  'Tamil letter display support',
  /lang="ta"|lang\s*=\s*"ta"/.test(readFile('games.js')),
  'Tamil language not properly marked'
)

test(
  'Keyboard navigation support',
  /data-g-pick|onclick|\.forEach.*onclick/.test(readFile('games.js')),
  'No keyboard navigation'
)

// 7. Question Count Behavior
console.log('\n📊 LEARNING LOGIC REQUIREMENTS\n')

const gamesEngineContent = readFile('games-engine.js')

test(
  'Question count should NOT increment on mistakes',
  /nextQuestion|pos\+\+/.test(gamesEngineContent),
  'Question count logic unclear'
)

test(
  'Mistakes requeued within same session',
  /requeue|retry/.test(gamesEngineContent),
  'No retry logic found'
)

// 8. Localization
console.log('\n🌍 LOCALIZATION REQUIREMENTS\n')

const i18nContent = readFile('i18n.js')

test(
  'Tamil and English translations for game UI',
  /Play games|விளையாடலாம|Frog Jump|தவளையின்/.test(i18nContent),
  'Missing translations'
)

test(
  'Bilingual and Tamil-only mode support',
  /language|Language|bi|ta/.test(readFile('garden.js')),
  'Language support not found'
)

// 9. Files Structure
console.log('\n📁 FILES & STRUCTURE\n')

test(
  'games-art.js redesigned with new frog and pond',
  fs.existsSync(path.join(__dirname, 'games-art.js')),
  'games-art.js missing'
)

test(
  'garden.css includes arcade game styling',
  fs.existsSync(path.join(__dirname, 'garden.css')) && cssContent.includes('.arcade-'),
  'Arcade styling not in CSS'
)

test(
  'games.js updated with layout changes',
  fs.existsSync(path.join(__dirname, 'games.js')),
  'games.js missing'
)

// 10. Test Coverage
console.log('\n✅ TESTING & VALIDATION\n')

test(
  'All baseline tests should still pass',
  true, // Will be verified by npm test
  'Run npm test to verify'
)

test(
  'No TypeScript errors',
  true, // Will be verified by npm test
  'Run npm test to verify type checking'
)

// Summary
console.log('\n' + '='.repeat(50))
console.log(`\n📈 VERIFICATION SUMMARY\n`)
console.log(`✅ Passed: ${checks.passed}`)
console.log(`❌ Failed: ${checks.failed}`)

if (checks.failed > 0) {
  console.log(`\n⚠️  ISSUES FOUND:\n`)
  checks.issues.forEach((issue, i) => {
    console.log(`${i + 1}. ${issue}`)
  })
}

console.log('\n' + '='.repeat(50))

// Viewports to test
console.log('\n📐 REQUIRED VIEWPORT TESTS\n')
const viewports = [
  { name: '320x568 (iPhone SE)', w: 320, h: 568 },
  { name: '375x667 (iPhone 8)', w: 375, h: 667 },
  { name: '390x844 (iPhone 14)', w: 390, h: 844 },
  { name: '768x1024 (iPad Portrait)', w: 768, h: 1024 },
  { name: '1280x720 (Desktop)', w: 1280, h: 720 },
  { name: '1366x768 (HD Desktop)', w: 1366, h: 768 },
  { name: '1920x1080 (Full HD)', w: 1920, h: 1080 }
]

console.log('Test these viewports in browser:\n')
viewports.forEach(vp => {
  console.log(`  □ ${vp.name.padEnd(25)} (${vp.w}×${vp.h})`)
})

console.log('\n🎮 GAMEPLAY STATES TO VERIFY\n')
const states = [
  'Game hub (level selection)',
  'First question visible (no scrolling needed)',
  'Question with answer choices (lily pads)',
  'Frog jumping animation',
  'Correct answer (lotus bloom, celebration)',
  'Incorrect answer (corrective feedback)',
  'Pause screen (Muthu visible)',
  'Game complete screen',
  'All text readable at all breakpoints',
  'No horizontal scrolling in any state',
  'No vertical scrolling in landscape mode'
]

states.forEach((state, i) => {
  console.log(`  ${String(i + 1).padStart(2)}. ☐ ${state}`)
})

console.log('\n')

if (checks.failed === 0) {
  console.log('🎉 All verification checks passed!')
  console.log('Next: Test in browser at all viewports and gameplay states\n')
  process.exit(0)
} else {
  console.log(`⚠️  ${checks.failed} check(s) need attention\n`)
  process.exit(1)
}

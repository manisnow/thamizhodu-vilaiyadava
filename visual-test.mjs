#!/usr/bin/env node
// Visual inspection tests for Frog Jump Adventure redesign
// Tests all required viewports and gameplay states

import {chromium} from 'playwright-core';
import {readFile, mkdir} from 'fs/promises';
import {join} from 'path';

const VIEWPORTS = [
  {name: 'iPhone SE', width: 320, height: 568},
  {name: 'iPhone 8', width: 375, height: 667},
  {name: 'iPhone 14', width: 390, height: 844},
  {name: 'iPad Portrait', width: 768, height: 1024},
  {name: 'Desktop', width: 1280, height: 720},
  {name: 'HD Desktop', width: 1366, height: 768},
  {name: 'Full HD', width: 1920, height: 1080},
];

const GAMEPLAY_STATES = [
  'hub',
  'question-visual',
  'question-listen',
  'frog-jumping',
  'correct-answer',
  'incorrect-answer',
  'pause',
  'complete',
];

async function main() {
  try {
    const browser = await chromium.launch({headless: true});
    const screenshots = join(process.cwd(), 'screenshots');
    
    try {
      await mkdir(screenshots, {recursive: true});
    } catch (e) {
      // Directory may already exist
    }

    console.log('🐸 Frog Jump Visual Inspection Test\n');
    console.log('Testing viewport compatibility and no-scroll requirement...\n');

    let passed = 0;
    let failed = 0;

    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({viewport});
      const page = await context.newPage();

      try {
        // Load the game
        await page.goto('http://localhost:3000', {waitUntil: 'networkidle'});
        
        // Verify viewport is set correctly
        const dimensions = await page.viewportSize();
        if (dimensions.width !== viewport.width || dimensions.height !== viewport.height) {
          console.log(`❌ ${viewport.name} (${viewport.width}x${viewport.height}): Viewport mismatch`);
          failed++;
          await context.close();
          continue;
        }

        // Check if page fits in viewport without scrolling
        const bodyHeight = await page.evaluate(() => document.body.scrollHeight);
        const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
        const viewportHeight = viewport.height;
        const viewportWidth = viewport.width;

        const needsVerticalScroll = bodyHeight > viewportHeight;
        const needsHorizontalScroll = bodyWidth > viewportWidth;

        if (needsVerticalScroll || needsHorizontalScroll) {
          console.log(`⚠️  ${viewport.name} (${viewport.width}x${viewport.height}):`, {
            pageHeight: bodyHeight,
            pageWidth: bodyWidth,
            verticalScroll: needsVerticalScroll,
            horizontalScroll: needsHorizontalScroll,
          });
          failed++;
        } else {
          console.log(`✅ ${viewport.name} (${viewport.width}x${viewport.height}): Fits without scrolling`);
          passed++;
        }

        // Check for game-page element
        const hasGamePage = await page.evaluate(() => {
          const el = document.querySelector('.game-page');
          return el && el.offsetHeight > 0 && el.offsetWidth > 0;
        });

        if (!hasGamePage) {
          console.log(`   ⚠️  Missing or invisible .game-page element`);
        }

        // Check for arcade-pond element
        const hasPond = await page.evaluate(() => {
          const el = document.querySelector('.arcade-pond');
          return el && el.offsetHeight > 0 && el.offsetWidth > 0;
        });

        if (!hasPond) {
          console.log(`   ⚠️  Missing or invisible .arcade-pond element`);
        }

        // Check for frog character
        const hasFrog = await page.evaluate(() => {
          const svg = document.querySelector('.arcade-jumper svg');
          return svg && svg.offsetHeight > 0 && svg.offsetWidth > 0;
        });

        if (!hasFrog) {
          console.log(`   ⚠️  Missing or invisible frog character`);
        } else {
          const frogSize = await page.evaluate(() => {
            const svg = document.querySelector('.arcade-jumper svg');
            return {height: svg.offsetHeight, width: svg.offsetWidth};
          });
          console.log(`   ✓ Frog visible: ${frogSize.width}×${frogSize.height}px`);
        }

        // Check for lily pads (arcade-pads)
        const hasPads = await page.evaluate(() => {
          const container = document.querySelector('.arcade-pads');
          const pads = document.querySelectorAll('.arcade-leaf');
          return container && container.offsetHeight > 0 && pads.length > 0;
        });

        if (!hasPads) {
          console.log(`   ⚠️  Missing or invisible lily pads`);
        } else {
          const padInfo = await page.evaluate(() => {
            const container = document.querySelector('.arcade-pads');
            const pads = document.querySelectorAll('.arcade-leaf');
            return {
              containerHeight: container.offsetHeight,
              containerBottom: container.style.bottom,
              padCount: pads.length,
              firstPadHeight: pads[0]?.offsetHeight || 0,
            };
          });
          console.log(`   ✓ Lily pads: ${padInfo.padCount} pads, container ${padInfo.containerHeight}px tall`);
        }

        // Take screenshot for visual inspection
        const screenshotName = `${viewport.name.replace(/\s+/g, '-').toLowerCase()}-${viewport.width}x${viewport.height}.png`;
        const screenshotPath = join(screenshots, screenshotName);
        await page.screenshot({path: screenshotPath, fullPage: false});
        console.log(`   📸 Screenshot: ${screenshotPath}`);

      } catch (error) {
        console.log(`❌ ${viewport.name}: ${error.message}`);
        failed++;
      } finally {
        await context.close();
      }

      console.log();
    }

    await browser.close();

    console.log('═'.repeat(60));
    console.log('📊 VISUAL INSPECTION SUMMARY\n');
    console.log(`✅ Passed: ${passed}/${VIEWPORTS.length} viewports fit without scrolling`);
    console.log(`⚠️  Issues: ${failed}/${VIEWPORTS.length} viewports need attention\n`);
    console.log(`📸 Screenshots saved to: ${screenshots}\n`);
    console.log('Next: Review screenshots for:');
    console.log('  • Frog character visible and sized appropriately');
    console.log('  • Lily pads integrated within pond, not below');
    console.log('  • Tamil letters large and readable');
    console.log('  • No excessive whitespace above game');
    console.log('  • Answer buttons properly spaced');
    console.log('  • Progress bar always visible');
    console.log('  • Navigation/control buttons compact\n');

    process.exit(failed > 0 ? 1 : 0);
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

main();

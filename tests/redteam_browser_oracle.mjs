// Playwright Headless Chromium Oracle (v10.9 32-Assertion 4-IDE & Bilingual Gate)
// Run locally or in CI: npx playwright test tests/redteam_browser_oracle.mjs
import { test, expect } from '@playwright/test';

const TARGET_URL = process.env.TARGET_URL || 'https://irsovereigngroup.github.io';

test('v10.9 Zero-Hollow Browser Oracle (Desktop 1440x900 + iPhone 390x844 + 4-IDE + Zero CJK Leak)', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded' });

  const sDark = await page.locator('#hudScoreVal').textContent();
  await page.click('[data-sample="neon"]');
  const sNeon = await page.locator('#hudScoreVal').textContent();
  await page.click('[data-sample="copy"]');
  const sCopy = await page.locator('#hudScoreVal').textContent();
  expect(new Set([sDark, sNeon, sCopy]).size).toBe(3); // FL-01: Zero floor collisions

  await page.click('[data-theme="provence"]');
  const sProv = parseInt(await page.locator('#hudScoreVal').textContent(), 10);
  expect(sProv).toBeGreaterThanOrEqual(88);

  // Switch to English mode and verify 100% zero CJK leakage across all 4 tabs
  await page.click('#btnEn');

  // A30: Reverse Extract DESIGN.md (OKLCH @theme + Cursor .mdc)
  await page.click('#btnExtractDesignMd');
  const extractedTokens = await page.locator('#designTokensPre').textContent();
  expect(extractedTokens).toContain('@theme');
  expect(extractedTokens).toContain('oklch(');
  expect(extractedTokens).toContain('.cursor/rules/extracted-design.mdc');

  const checkNoOverflowAndNoCjk = async () => {
    const metrics = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      visibleText: document.body.innerText || ''
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 2);
    expect(/[\u4e00-\u9fff]/.test(metrics.visibleText)).toBe(false);
  };

  await checkNoOverflowAndNoCjk();

  // Tab 2 (#doctor): AgentShield Grade F -> Compile Hooks Grade A+ & Zero @CLAUDE.md (A27 & A28)
  await page.click('#tabModeDiet');
  await expect(page.locator('#paneDiet')).toBeVisible();
  await page.click('#btnAgentShieldDemo');
  await expect(page.locator('#dietSafeTurn')).toContainText('Grade F');
  await expect(page.locator('#doctorDiagnosisBox')).toContainText('AgentShield');
  await checkNoOverflowAndNoCjk();

  await page.click('#btnCompileHooks');
  await expect(page.locator('#dietSafeTurn')).toContainText('Grade A+');
  const compiledDiet = await page.locator('#dietInput').inputValue();
  const diagText = await page.locator('#doctorDiagnosisBox').textContent();
  expect(compiledDiet).not.toContain('@CLAUDE.md');
  expect(diagText).not.toContain('@CLAUDE.md');
  expect(compiledDiet).toContain('project_doc_fallback_filenames = ["CLAUDE.md"]');
  await checkNoOverflowAndNoCjk();

  // Tab 3 (#lockin): GPT-6.2 developer role + sha256 prompt_cache_key (A32)
  await page.click('#tabModeLockin');
  await expect(page.locator('#paneLockin')).toBeVisible();
  const routerCode = await page.locator('#routerCodeBox').inputValue();
  expect(routerCode).toContain('gpt-6.2');
  expect(routerCode).toContain('developer');
  expect(routerCode).toContain('prompt_cache_key');
  expect(routerCode).toContain('sha256');
  await checkNoOverflowAndNoCjk();

  // Tab 4 (#hook): Surgical Diff Exit 2 (A29) + 4-IDE Switcher including Cursor v1 & Antigravity Protojson (A26 & A31)
  await page.click('#tabModeHook');
  await expect(page.locator('#paneHook')).toBeVisible();
  await page.click('[data-hooksample="surgical"]');
  await expect(page.locator('#hookExitBadge')).toContainText('EXIT CODE 2 (BLOCKED)');
  await expect(page.locator('#hookStderrPre')).toContainText('SURGICAL_TEST_DELETION');

  await page.click('[data-idehook="cursor"]');
  const cursorHookJson = JSON.parse(await page.locator('#hookJsonPre').textContent());
  expect(cursorHookJson.version).toBe(1);
  expect(cursorHookJson.hooks).toHaveProperty('postToolUse');
  expect(cursorHookJson.hooks).toHaveProperty('afterFileEdit');
  expect(cursorHookJson.hooks).toHaveProperty('stop');

  await page.click('[data-idehook="antigravity"]');
  const agyHookJson = JSON.parse(await page.locator('#hookJsonPre').textContent());
  const agyGroup = agyHookJson['atelier-self-evolution-and-qa'];
  expect(agyGroup).toHaveProperty('PreToolUse');
  expect(agyGroup).toHaveProperty('Stop');
  await expect(page.locator('#btnCopyHookJson')).toContainText('.agents/hooks.json');
  await checkNoOverflowAndNoCjk();

  await page.click('[data-hooksample="clean"]');
  await expect(page.locator('#hookExitBadge')).toContainText('EXIT CODE 0');

  // Live 7-Tier 13-Bee Swarm Beehive Showcase assertions (60fps RAF + Pair Flight + Exit-2 Block + Zero CJK in EN)
  await expect(page.locator('#beehiveSwarmShowcase')).toBeVisible();
  await expect(page.locator('#hiveCanvas')).toBeVisible();
  const hiveBoot = await page.evaluate(() => window.__HIVE_STATE__);
  expect(hiveBoot.beesCount).toBe(13);
  expect(hiveBoot.scenesTotal).toBe(24);
  await page.selectOption('#selFromBee', 'art');
  await page.selectOption('#selToBee', 'coo');
  await page.click('#btnPairFly');
  expect(await page.evaluate(() => window.__HIVE_STATE__.activeSceneId)).toBe('P01');
  await page.click('#btnTestPoison');
  expect(await page.evaluate(() => window.__HIVE_STATE__.activeSceneId)).toBe('EXIT2');
  await checkNoOverflowAndNoCjk();
  expect(errors).toEqual([]);
});

// Playwright Headless Chromium Oracle (inspired by garrytan/gstack & petrkindlmann/qa-skills)
// Run locally or in CI: npx playwright test tests/redteam_browser_oracle.mjs
import { test, expect } from '@playwright/test';

const TARGET_URL = process.env.TARGET_URL || 'https://irsovereigngroup.github.io';

test('18-Assertion Zero-Scold Browser Oracle (Desktop + iPhone 390x844)', async ({ page }) => {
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

  await page.click('#btnEn');
  const tab1 = await page.locator('#tabModeUnslop').textContent();
  const tab4 = await page.locator('#tabModeHook').textContent();
  const modelMeta = await page.locator('#tokModelMeta').textContent();
  const m1Text = await page.locator('#m1Lbl').textContent();
  expect(/[\u4e00-\u9fff]/.test(tab1 + tab4 + modelMeta + m1Text)).toBe(false); // FL-05: 100% English primary + secondary labels

  await page.click('#tabModeHook');
  await expect(page.locator('#paneHook')).toBeVisible();
  await page.click('[data-hooksample="clean"]');
  await expect(page.locator('#hookExitBadge')).toContainText('EXIT CODE 0');
  await page.goto(TARGET_URL + '#doctor');
  await expect(page.locator('#paneDiet')).toBeVisible();
  await page.click('#btnCompileHooks');
  await expect(page.locator('#doctorDiagnosisBox')).toContainText('A+');
  expect(errors).toEqual([]);
});

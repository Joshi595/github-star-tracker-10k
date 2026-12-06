import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  '/',
  '/rising/',
  '/weekly/',
  '/collections/',
  '/topics/',
  '/repo/vercel/next.js/',
  '/compare/?r=kubernetes/kubernetes,vercel/next.js',
  '/lists/',
  '/about/',
];

/** Overlays that only exist after an interaction, so a page scan never sees them. */
const OVERLAYS: Record<string, (page: Page) => Promise<void>> = {
  'the detail drawer': async (page) => {
    // As openExplorer in explorer.spec.ts: rows open the drawer only once the dataset has loaded.
    await page.goto('/');
    await expect(page.getByText('Loading the full list')).toHaveCount(0);
    await page.getByRole('searchbox', { name: 'Search repositories' }).fill('kubernetes');
    await page.locator('.explorer .row-name').first().click();
    await expect(page.locator('.drawer').getByText('Maintenance')).toBeVisible();
  },
  'the command palette': async (page) => {
    await page.goto('/rising/');
    const palette = page.getByRole('dialog', { name: 'Quick search' });
    // The shortcut only works once the palette's script has loaded.
    await expect(async () => {
      await page.keyboard.press('Control+k');
      await expect(palette).toBeVisible({ timeout: 500 });
    }).toPass();
    await palette.getByRole('combobox').fill('react');
    await expect(palette.getByRole('option').first()).toBeVisible();
  },
};

async function seriousViolations(page: Page): Promise<string[]> {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map(
      (violation) =>
        `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
    );
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of PAGES) {
    test(`${path} has no serious accessibility violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      expect(await seriousViolations(page)).toEqual([]);
    });
  }

  for (const [name, open] of Object.entries(OVERLAYS)) {
    test(`${name} has no serious accessibility violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await open(page);
      expect(await seriousViolations(page)).toEqual([]);
    });
  }
}

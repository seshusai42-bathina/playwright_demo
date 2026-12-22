import { test, expect } from '@playwright/test';
test('has title', async ({ page }) => {
    await page.goto('https://gajambhoomi.com/');
     await expect(page).toHaveTitle(/GajamBhoomi/);
});

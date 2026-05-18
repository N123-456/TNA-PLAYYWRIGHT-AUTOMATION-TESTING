import {test,expect} from '@playwright/test';

test('has title', async ({ page }) => {
   await page.goto('https://cms-revamp-qa.sdnapp.net/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  // Expects page to have a heading with the name of Installation.
  await page.fill('input[name="email"]', 'danyal.waheed@softoo.co');
  await page.fill('input[name="password"]', 'Kingmaker@1');

  // 3. Click login
  await page.click('button[type="submit"]')
  await page.waitForURL('https://cms-revamp-qa.sdnapp.net/v2/home');
  await page.waitForTimeout(1000);
  await page.locator('div').filter({ hasText: 'Child' }).first();
  await page.waitForTimeout(1000);
  await page.getByText('Children').nth(1).click();
  await page.waitForTimeout(1000);
  await page.getByPlaceholder('E.g. David').fill('david');
  await page.getByPlaceholder('E.g. Convey').fill('convey');
  await page.getByPlaceholder('E.g. nickname').fill('davi');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Select Gender' }).click();

  await page.waitForTimeout(1000);

  await page.locator('text="Male"')
    .click({ force: true });
  const dateInput = page.locator('input[placeholder="Select Date Of Birth"]');
  await dateInput.nth(0).click();

  await page.getByRole('button', { name: '18' }).nth(0)
    .click();
    await page.getByRole('button', { name: '5' }).nth(0)
    .click();
    await page.getByRole('button', { name: '2023' }).nth(0)
    .click();

      const dateInput1 = page.locator('input[placeholder="Select Registration Date"]');
  await dateInput1.nth(1).click();

  await page.getByRole('button', { name: '18' }).nth(1)
    .click();
    await page.getByRole('button', { name: '4' }).nth(1)
    .click();
    await page.getByRole('button', { name: '2022' }).nth(1)
    .click();
//   await page.locator('input[type="number"]').fill('10');
//   await page.getByRole('button', { name: 'Save' }).click();
});
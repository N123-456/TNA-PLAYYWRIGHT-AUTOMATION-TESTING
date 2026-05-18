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
     await page.getByText('Session').first().click();
  await page.getByRole('button', { name: 'Session' }).click();
  await page.getByRole('button', { name: 'Create Session' }).click();
  await page.getByPlaceholder('E.g. Full Day Session').fill('Full Day Session');
  await page.waitForTimeout(1000);
  const dateInput = page.locator('input[placeholder="DD-MM-YYYY"]');
  await dateInput.nth(0).click();

  await page.getByRole('button', { name: '18' }).nth(0)
    .click();
  const dateInput1 = page.locator('input[placeholder="DD-MM-YYYY"]');
  await dateInput1.nth(1).click();

  await page.getByRole('button', { name: '22' }).nth(1)
    .click();
  await page.getByPlaceholder('Start Time').click();
  await page.getByRole('spinbutton', { name: 'Hours' }).nth(0).fill('8');
  await page.getByRole('spinbutton', { name: 'Minutes' }).nth(0).fill('30');
  await page.getByRole('spinbutton', { name: 'Meridiem' }).nth(0).fill('am');

  await page.getByPlaceholder('End Time').click();
  await page.getByRole('spinbutton', { name: 'Hours' }).nth(1).fill('4');
  await page.getByRole('spinbutton', { name: 'Minutes' }).nth(1).fill('30');
  await page.getByRole('spinbutton', { name: 'Meridiem' }).nth(1).fill('pm');
  await page.getByRole('button', { name: 'Next' }).click();

  const under2Row = page.locator('div', { hasText: 'Under 2 Rate' });

  // then pick inputs inside SAME row carefully
  const inputs = under2Row.locator('input[type="number"]');

  await inputs.nth(0).fill('100'); // Daily Rate
  await inputs.nth(1).fill('200'); // Full Time Rate

  const under2Row1 = page.locator('div', { hasText: '2-3 Years Rate' });

  // then pick inputs inside SAME row carefully
  const inputs1 = under2Row1.locator('input[type="number"]');

  await inputs1.nth(0).fill('150'); // Daily Rate
  await inputs1.nth(1).fill('300'); // Full Time Rate

  const under2Row2 = page.locator('div', { hasText: '3+ Years Rate' });

  // then pick inputs inside SAME row carefully
  const inputs2 = under2Row2.locator('input[type="number"]');

  await inputs2.nth(0).fill('200'); // Daily Rate
  await inputs2.nth(1).fill('350'); // Full Time Rate

  const under2Row3 = page.locator('div', { hasText: '5+ Years Rate' });

  // then pick inputs inside SAME row carefully
  const inputs3 = under2Row3.locator('input[type="number"]');

  await inputs3.nth(0).fill('250'); // Daily Rate
  await inputs3.nth(1).fill('400'); // Full Time Rate

  await page.getByRole('button', { name: 'Save' }).click();

  await page.getByRole('button', { name: 'Additional Items' }).click();
  await page.getByRole('button', { name: 'Add New Item' }).click();
  await page.getByPlaceholder('Enter Name').fill('brunch');
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Select Category' }).click();

  await page.waitForTimeout(1000);

  await page.locator('text="Meal"')
    .click({ force: true });
  await page.locator('input[type="number"]').fill('10');
  await page.getByRole('button', { name: 'Save' }).click();
});

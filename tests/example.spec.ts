import { test, expect } from '@playwright/test';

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
  await page.waitForURL('https://cms-revamp-qa.sdnapp.net/v2/branch-view');
  await page.getByRole('button', { name: 'QA Test' }).click();
 //123
  await page.getByText('Add Branch').click();
 //123
  await page.getByPlaceholder('Enter branch name').fill('Sharjeel Branch');
  //123
  await page.getByPlaceholder('Enter registration name').fill('12345678');
 //123
  await page.getByPlaceholder('Enter tracking name').fill('1234567890');
  //123
  await page.getByPlaceholder('+441234567890').fill('03435364935');
  //123
  await page.getByRole('button', { name: 'Select operational period' }).click();
  await page.getByRole('button', { name: 'All Year' }).click();
  //123
  await page.locator('label:has-text("Is Head Office")').click();
  await page.getByPlaceholder('Enter opening time').click();
  await page.locator('[aria-label="10 hours"]').click();
  await page.locator('[aria-label="30 minutes"]').click();

  // await page.getByPlaceholder('Enter closing time').click();
  // await page.getByRole('option', { name: '2 hours' }).first().click();
  // await page.waitForTimeout(2000);
  // // Select minutes
  // await page.getByRole('option', { name: '30 minutes' }).first().click();
  await page.getByPlaceholder('Enter address').fill('123 Main Street');
  //123
  await page.getByPlaceholder('Enter street address').fill('korang Road');
  //123
  await page.getByPlaceholder('Enter city').fill('Islamabad');
  //123
  await page.getByRole('button', { name: 'Select Country' }).click();
  await page.getByRole('button', { name: 'Pakistan' }).click();
  //123
  await page.getByPlaceholder('Enter Postcode').fill('44000');
   await page.getByRole('button', { name: 'Add Branch' }).click();
  //123
});

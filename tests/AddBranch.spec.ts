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
  await page.waitForURL('https://cms-revamp-qa.sdnapp.net/v2/home');
  await page.getByRole('button', { name: 'QA Test' }).click();
  123
    await page.getByText('Add Branch').click();
   //123
    await page.getByPlaceholder('Enter branch name').fill('Sharjeel Branch');
    //123
    await page.getByPlaceholder('Enter registration name').fill('24242424');
   //123
    await page.getByPlaceholder('Enter tracking name').fill('001001');
    //123
    await page.getByPlaceholder('+441234567890').fill('23232323232');
    //123
    await page.getByRole('button', { name: 'Select operational period' }).click();
    await page.getByRole('button', { name: 'All Year' }).click();
    //123
    await page.locator('label:has-text("Is Head Office")').click();
    await page.getByPlaceholder('Enter opening time').click();
    await page.locator('[aria-label="10 hours"]').click();
    await page.locator('[aria-label="30 minutes"]').click();

  await page.getByPlaceholder('Enter closing time').click();
  await page.getByRole('spinbutton', { name: 'Hours' }).nth(1).fill('2');
  await page.getByRole('spinbutton', { name: 'Minutes' }).nth(1).fill('30');
  await page.getByRole('spinbutton', { name: 'Meridiem' }).nth(1).fill('pm');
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
  123
  await page.waitForURL('https://my-shop-y2vo.vercel.app/user/dashboard');
  await page.getByText('Branch Overview').click();
    await page.getByRole('button', { name: 'Financial Setting' }).click();
    await page.locator('input[name="siblingDiscount"][value="Yes"]').check();
    await page.locator('input[name="surcharge"][value="Yes"]').check();
    const discount = page.locator('input[type="number"]');

  await discount.fill('25');
  await expect(discount).toHaveValue('25');
  await page.getByRole('button', { name: 'Room Details' }).click();
  await page.getByRole('button', { name: 'Add new room' }).click();
  await page.getByPlaceholder('E.g. Star').fill('Star');
  await page.getByRole('button', { name: 'Select age' }).click();
  await page.getByRole('button', { name: 'Select age' }).click();

  await page.waitForTimeout(1000);

  await page.locator('text="Between 2 and 3 years"')
    .click({ force: true });
  await page.getByPlaceholder('E.g. 20').fill('2.5');
  await page.getByPlaceholder('E.g. 30.5').fill('30');
  await page.getByRole('button', { name: 'Save Info' }).click();

 
});

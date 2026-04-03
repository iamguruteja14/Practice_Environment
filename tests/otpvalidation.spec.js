import { test, expect } from '@playwright/test';

test('OTP automation using API response', async ({ page }) => {

  let otpValue;

  // Listen to network responses
  page.on('response', async (response) => {
    if (response.url().includes('/generate-otp')) {
      const body = await response.json();
      otpValue = body.otp;
      console.log("OTP:", otpValue);
    }
  });

  await page.goto('https://example.com/login');

  await page.fill('#mobile', '9876543210');
  await page.click('#sendOtp');

  // Wait for OTP response
  await page.waitForTimeout(2000);

  // Enter OTP captured from API
  await page.fill('#otp', otpValue);
  await page.click('#verifyOtp');

  await expect(page).toHaveURL(/dashboard/);
});
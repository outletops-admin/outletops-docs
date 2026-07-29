import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function clickButtonByText(page, targetText) {
  const clicked = await page.evaluate((text) => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes(text));
    if (btn) {
      btn.click();
      return true;
    }
    return false;
  }, targetText);
  return clicked;
}

async function run() {
  const screenshotDir = path.resolve('src/assets/screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();

  try {
    // 1. Capture Login Page
    console.log('Navigating to login page...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'login.png') });
    console.log('Captured login.png');

    // 2. Log in as Superadmin
    console.log('Logging in as Superadmin...');
    const clickedSuperadmin = await clickButtonByText(page, 'Superadmin');
    if (!clickedSuperadmin) {
      console.log('Failed to click Superadmin demo button. Attempting direct login...');
      // Fallback: fill form
      await page.type('input[type="email"]', 'superadmin@example.com');
      await page.type('input[type="password"]', 'SuperAdmin@1234');
      await clickButtonByText(page, 'Sign in');
    }
    await delay(4000); // Wait for redirect

    // Take Superadmin Screenshots
    console.log('Capturing Superadmin Dashboard...');
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_dashboard.png') });
    console.log('Captured superadmin_dashboard.png');

    console.log('Navigating to Superadmin Roles...');
    await page.goto('http://localhost:3000/superadmin/global-roles', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_roles.png') });
    console.log('Captured superadmin_roles.png');

    console.log('Navigating to Superadmin Settings...');
    await page.goto('http://localhost:3000/superadmin/settings', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_settings.png') });
    console.log('Captured superadmin_settings.png');

    // Logout
    console.log('Logging out Superadmin...');
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    
    // 3. Log in as Admin
    console.log('Navigating to login page for Admin...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    await delay(2000);

    console.log('Logging in as Admin...');
    const clickedAdmin = await clickButtonByText(page, 'Admin');
    if (!clickedAdmin) {
      console.log('Failed to click Admin button. Attempting direct login...');
      await page.type('input[type="email"]', 'sanjay.mehta@spiceroutekitchen.com');
      await page.type('input[type="password"]', 'Admin@123');
      await clickButtonByText(page, 'Sign in');
    }
    await delay(5000); // Wait for redirect and data loading

    // Parse Org ID from URL
    const currentUrl = page.url();
    console.log('Logged in Admin, current URL:', currentUrl);
    const orgIdMatch = currentUrl.match(/\/client\/([a-zA-Z0-9]+)/);
    let orgId = '';
    if (orgIdMatch && orgIdMatch[1]) {
      orgId = orgIdMatch[1];
      console.log('Detected Org ID:', orgId);
    } else {
      console.log('Could not detect Org ID from URL. Using default or links.');
    }

    // Capture Admin Dashboards
    console.log('Capturing Admin Dashboard...');
    await page.screenshot({ path: path.join(screenshotDir, 'admin_dashboard.png') });
    console.log('Captured admin_dashboard.png');

    if (orgId) {
      console.log('Navigating to Admin Tasks...');
      await page.goto(`http://localhost:3000/client/${orgId}/task`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_tasks.png') });
      console.log('Captured admin_tasks.png');

      console.log('Navigating to Admin Employees...');
      await page.goto(`http://localhost:3000/client/${orgId}/employees`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_employees.png') });
      console.log('Captured admin_employees.png');

      console.log('Navigating to Admin Attendance...');
      await page.goto(`http://localhost:3000/client/${orgId}/attendance`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_attendance.png') });
      console.log('Captured admin_attendance.png');

      console.log('Navigating to Admin Settings...');
      await page.goto(`http://localhost:3000/client/${orgId}/settings`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_settings.png') });
      console.log('Captured admin_settings.png');

      // POS Navigation
      console.log('Navigating to POS Dashboard...');
      await page.goto(`http://localhost:3000/pos/${orgId}/dashboard`, { waitUntil: 'networkidle2' });
      await delay(4000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_dashboard.png') });
      console.log('Captured pos_dashboard.png');

      console.log('Navigating to POS Waiter...');
      await page.goto(`http://localhost:3000/pos/${orgId}/waiter`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_waiter.png') });
      console.log('Captured pos_waiter.png');

      console.log('Navigating to POS Kitchen...');
      await page.goto(`http://localhost:3000/pos/${orgId}/kitchen`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_kitchen.png') });
      console.log('Captured pos_kitchen.png');

      console.log('Navigating to POS Tables...');
      await page.goto(`http://localhost:3000/pos/${orgId}/tables`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_tables.png') });
      console.log('Captured pos_tables.png');

      console.log('Navigating to POS Menu...');
      await page.goto(`http://localhost:3000/pos/${orgId}/menu`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_menu.png') });
      console.log('Captured pos_menu.png');
    }

  } catch (error) {
    console.error('An error occurred during capture:', error);
  } finally {
    console.log('Closing browser...');
    await browser.close();
  }
}

run();

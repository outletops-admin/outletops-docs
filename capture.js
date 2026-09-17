import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fillAndLogin(page, email, password) {
  console.log(`Attempting login for: ${email}`);
  await page.goto('http://localhost:3000/auth/login', { waitUntil: 'networkidle2' });
  await delay(1500);

  // Focus and type email cleanly
  const emailInput = await page.$('input#email, input[type="email"]');
  if (emailInput) {
    await emailInput.focus();
    await page.keyboard.down('Meta');
    await page.keyboard.press('A');
    await page.keyboard.up('Meta');
    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');
    await page.keyboard.press('Backspace');
    await emailInput.type(email, { delay: 15 });
  } else {
    console.error('Email input not found!');
  }

  // Focus and type password cleanly
  const passInput = await page.$('input#password, input[type="password"]');
  if (passInput) {
    await passInput.focus();
    await page.keyboard.down('Meta');
    await page.keyboard.press('A');
    await page.keyboard.up('Meta');
    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');
    await page.keyboard.press('Backspace');
    await passInput.type(password, { delay: 15 });
  } else {
    console.error('Password input not found!');
  }

  await delay(500);

  // Click submit button
  const submitBtn = await page.$('button[type="submit"]');
  if (submitBtn) {
    await submitBtn.click();
  } else {
    await page.keyboard.press('Enter');
  }

  // Wait for login request & redirect
  await delay(4000);
  console.log(`Post-login URL for ${email}: ${page.url()}`);
}

async function clearStorage(page) {
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  await delay(1000);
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
    // -------------------------------------------------------------
    // 1. CAPTURE LOGIN PAGE
    // -------------------------------------------------------------
    console.log('--- 1. Login Page ---');
    await page.goto('http://localhost:3000/auth/login', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'login.png') });
    console.log('Captured login.png');

    // -------------------------------------------------------------
    // 2. SUPERADMIN SCREENSHOTS
    // -------------------------------------------------------------
    console.log('--- 2. Superadmin Flow ---');
    await fillAndLogin(page, 'superadmin@example.com', 'SuperAdmin@123');

    // Dashboard
    await page.goto('http://localhost:3000/superadmin/dashboard', { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_dashboard.png') });
    console.log('Captured superadmin_dashboard.png');

    // Organizations Table
    await page.goto('http://localhost:3000/superadmin/organizations', { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_organizations.png') });
    console.log('Captured superadmin_organizations.png');

    // Detect first Organization ID from DOM or fallback to known ID
    const detectedOrgId = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href*="/superadmin/organizations/"]'));
      for (const link of links) {
        const href = link.getAttribute('href') || '';
        const match = href.match(/\/superadmin\/organizations\/([a-zA-Z0-9]+)/);
        if (match && match[1] !== 'create') return match[1];
      }
      return null;
    });

    const targetOrgId = detectedOrgId || '6a521d6ae471dc4e3c267b0e';
    console.log('Using Org ID for Superadmin detail view:', targetOrgId);

    const orgDetailUrl = `http://localhost:3000/superadmin/organizations/${targetOrgId}`;
    
    // Tab 1: Overview
    await page.goto(orgDetailUrl, { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_org_overview.png') });
    console.log('Captured superadmin_org_overview.png');

    // Click Tab 2: Module Access
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('.ant-tabs-tab, button, [role="tab"]'));
      const tab = tabs.find(t => t.textContent && t.textContent.includes('Module Access'));
      if (tab) tab.click();
    });
    await delay(1500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_org_module_access.png') });
    console.log('Captured superadmin_org_module_access.png');

    // Click Tab 3: Invoices
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('.ant-tabs-tab, button, [role="tab"]'));
      const tab = tabs.find(t => t.textContent && t.textContent.includes('Invoices'));
      if (tab) tab.click();
    });
    await delay(1500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_org_invoices.png') });
    console.log('Captured superadmin_org_invoices.png');

    // Click Tab 4: Pricing
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('.ant-tabs-tab, button, [role="tab"]'));
      const tab = tabs.find(t => t.textContent && t.textContent.includes('Pricing'));
      if (tab) tab.click();
    });
    await delay(1500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_org_pricing.png') });
    console.log('Captured superadmin_org_pricing.png');

    // Click Tab 5: Settings
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('.ant-tabs-tab, button, [role="tab"]'));
      const tab = tabs.find(t => t.textContent && t.textContent.includes('Settings'));
      if (tab) tab.click();
    });
    await delay(1500);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_org_settings.png') });
    console.log('Captured superadmin_org_settings.png');

    // Create Org Wizard
    await page.goto('http://localhost:3000/superadmin/organizations/create', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_create_org.png') });
    console.log('Captured superadmin_create_org.png');

    // Leads
    await page.goto('http://localhost:3000/superadmin/leads', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_leads.png') });
    console.log('Captured superadmin_leads.png');

    // Global Roles
    await page.goto('http://localhost:3000/superadmin/global-roles', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_roles.png') });
    console.log('Captured superadmin_roles.png');

    // Platform Modules
    await page.goto('http://localhost:3000/superadmin/modules', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_modules.png') });
    console.log('Captured superadmin_modules.png');

    // Themes
    await page.goto('http://localhost:3000/superadmin/themes', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_themes.png') });
    console.log('Captured superadmin_themes.png');

    // Superadmin Settings
    await page.goto('http://localhost:3000/superadmin/settings', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_settings.png') });
    console.log('Captured superadmin_settings.png');

    // Superadmin Live Support
    await page.goto('http://localhost:3000/superadmin/live-support', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_live_support.png') });
    console.log('Captured superadmin_live_support.png');

    // Payments / Invoices
    await page.goto('http://localhost:3000/superadmin/payments', { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.screenshot({ path: path.join(screenshotDir, 'superadmin_payments.png') });
    console.log('Captured superadmin_payments.png');

    // Logout Superadmin
    await clearStorage(page);

    // -------------------------------------------------------------
    // 3. ORG ADMIN FLOW (Sanjay Mehta - Spice Route Bistro)
    // -------------------------------------------------------------
    console.log('--- 3. Org Admin Flow ---');
    await fillAndLogin(page, 'sanjay.mehta@spiceroutekitchen.com', 'Admin@123');

    // Detect active Org ID from URL
    let currentUrl = page.url();
    let orgIdMatch = currentUrl.match(/\/client\/([a-zA-Z0-9]+)/);
    let orgId = orgIdMatch ? orgIdMatch[1] : '';

    if (!orgId) {
      console.log('Navigating to /client to trigger redirect or select org...');
      await page.goto('http://localhost:3000/client', { waitUntil: 'networkidle2' });
      await delay(2500);
      currentUrl = page.url();
      orgIdMatch = currentUrl.match(/\/client\/([a-zA-Z0-9]+)/);
      orgId = orgIdMatch ? orgIdMatch[1] : '6a521d6ae471dc4e3c267b0e';
    }

    console.log('Active Admin Org ID:', orgId);

    if (orgId) {
      // Dashboard
      await page.goto(`http://localhost:3000/client/${orgId}/dashboard`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_dashboard.png') });
      console.log('Captured admin_dashboard.png');

      // Org Switcher screenshot
      await page.evaluate(() => {
        const selector = document.querySelector('.ant-select-selection-search-input, [class*="org-select"], [class*="OrgSwitcher"]');
        if (selector) (selector).click();
      });
      await delay(1000);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_org_switcher.png') });
      console.log('Captured admin_org_switcher.png');
      await page.keyboard.press('Escape');

      // Task
      await page.goto(`http://localhost:3000/client/${orgId}/task`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_tasks.png') });
      console.log('Captured admin_tasks.png');

      // Issue
      await page.goto(`http://localhost:3000/client/${orgId}/issue`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_issues.png') });
      console.log('Captured admin_issues.png');

      // Request
      await page.goto(`http://localhost:3000/client/${orgId}/request`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_requests.png') });
      console.log('Captured admin_requests.png');

      // Inventory
      await page.goto(`http://localhost:3000/client/${orgId}/inventory`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_inventory.png') });
      console.log('Captured admin_inventory.png');

      // Suppliers
      await page.goto(`http://localhost:3000/client/${orgId}/suppliers`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_suppliers.png') });
      console.log('Captured admin_suppliers.png');

      // Purchase Orders
      await page.goto(`http://localhost:3000/client/${orgId}/purchase-orders`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_purchase_orders.png') });
      console.log('Captured admin_purchase_orders.png');

      // Attendance
      await page.goto(`http://localhost:3000/client/${orgId}/attendance`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_attendance.png') });
      console.log('Captured admin_attendance.png');

      // Shift Scheduler
      await page.goto(`http://localhost:3000/client/${orgId}/shift-scheduler`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_shift_scheduler.png') });
      console.log('Captured admin_shift_scheduler.png');

      // Vouchers
      await page.goto(`http://localhost:3000/client/${orgId}/voucher`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_vouchers.png') });
      console.log('Captured admin_vouchers.png');

      // Coupons
      await page.goto(`http://localhost:3000/client/${orgId}/coupons`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_coupons.png') });
      console.log('Captured admin_coupons.png');

      // SOP
      await page.goto(`http://localhost:3000/client/${orgId}/sop`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_sop.png') });
      console.log('Captured admin_sop.png');

      // Salary Management
      await page.goto(`http://localhost:3000/client/${orgId}/salary-management`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_salary.png') });
      console.log('Captured admin_salary.png');

      // Activity Logs
      await page.goto(`http://localhost:3000/client/${orgId}/logs`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_logs.png') });
      console.log('Captured admin_logs.png');

      // Live Support
      await page.goto(`http://localhost:3000/client/${orgId}/live-support`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_live_support.png') });
      console.log('Captured admin_live_support.png');

      // My Wallet
      await page.goto(`http://localhost:3000/client/${orgId}/wallet`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_wallet.png') });
      console.log('Captured admin_wallet.png');

      // Integrations
      await page.goto(`http://localhost:3000/client/${orgId}/integrations`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_integrations.png') });
      console.log('Captured admin_integrations.png');

      // Payment Gateways
      await page.goto(`http://localhost:3000/client/${orgId}/payment-gateways`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_payment_gateways.png') });
      console.log('Captured admin_payment_gateways.png');

      // Employees
      await page.goto(`http://localhost:3000/client/${orgId}/employees`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_employees.png') });
      console.log('Captured admin_employees.png');

      // Role Management
      await page.goto(`http://localhost:3000/client/${orgId}/roles`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_roles.png') });
      console.log('Captured admin_roles.png');

      // Notifications
      await page.goto(`http://localhost:3000/client/${orgId}/notifications`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_notifications.png') });
      console.log('Captured admin_notifications.png');

      // Settings
      await page.goto(`http://localhost:3000/client/${orgId}/settings`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_settings.png') });
      console.log('Captured admin_settings.png');

      // AI Review
      await page.goto(`http://localhost:3000/client/${orgId}/ai-review`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'admin_ai_review.png') });
      console.log('Captured admin_ai_review.png');

      // -------------------------------------------------------------
      // 4. POS OPERATIONS SCREENSHOTS (Admin Session)
      // -------------------------------------------------------------
      console.log('--- 4. POS Operations Flow ---');
      
      // POS Dashboard
      await page.goto(`http://localhost:3000/pos/${orgId}/dashboard`, { waitUntil: 'networkidle2' });
      await delay(3000);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_dashboard.png') });
      console.log('Captured pos_dashboard.png');

      // POS Waiter View
      await page.goto(`http://localhost:3000/pos/${orgId}/waiter`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_waiter.png') });
      console.log('Captured pos_waiter.png');

      // POS Kitchen Display (Kitchen Station tab)
      await page.goto(`http://localhost:3000/pos/${orgId}/kitchen`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_kitchen_tab.png') });
      console.log('Captured pos_kitchen_tab.png');
      await page.screenshot({ path: path.join(screenshotDir, 'pos_kitchen.png') });

      // Click Bar Station Tab
      await page.evaluate(() => {
        const tabs = Array.from(document.querySelectorAll('.ant-tabs-tab, button, [role="tab"]'));
        const tab = tabs.find(t => t.textContent && t.textContent.includes('Bar'));
        if (tab) tab.click();
      });
      await delay(1500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_bar_tab.png') });
      console.log('Captured pos_bar_tab.png');

      // Table Manager
      await page.goto(`http://localhost:3000/pos/${orgId}/tables`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_tables.png') });
      console.log('Captured pos_tables.png');

      // Menu Manager
      await page.goto(`http://localhost:3000/pos/${orgId}/menu`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_menu.png') });
      console.log('Captured pos_menu.png');

      // Menu Engineering
      await page.goto(`http://localhost:3000/pos/${orgId}/menu-engineering`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_menu_engineering.png') });
      console.log('Captured pos_menu_engineering.png');

      // Food Cost Trend Report
      await page.goto(`http://localhost:3000/pos/${orgId}/reports/food-cost`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_food_cost.png') });
      console.log('Captured pos_food_cost.png');

      // Delivery Hub
      await page.goto(`http://localhost:3000/pos/${orgId}/delivery`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_delivery.png') });
      console.log('Captured pos_delivery.png');

      // Expenses
      await page.goto(`http://localhost:3000/pos/${orgId}/expenses`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_expenses.png') });
      console.log('Captured pos_expenses.png');

      // Report: Variance
      await page.goto(`http://localhost:3000/pos/${orgId}/reports/variance`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_report_variance.png') });
      console.log('Captured pos_report_variance.png');
      await page.screenshot({ path: path.join(screenshotDir, 'pos_variance.png') });

      // Report: Voided Items
      await page.goto(`http://localhost:3000/pos/${orgId}/reports/voided`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_report_voided.png') });
      console.log('Captured pos_report_voided.png');

      // Report: GST Summary
      await page.goto(`http://localhost:3000/pos/${orgId}/reports/gst`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_report_gst.png') });
      console.log('Captured pos_report_gst.png');

      // Report: Day-End Summary
      await page.goto(`http://localhost:3000/pos/${orgId}/reports/day-end`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_report_day_end.png') });
      console.log('Captured pos_report_day_end.png');

      // Customer Feedback
      await page.goto(`http://localhost:3000/pos/${orgId}/feedback`, { waitUntil: 'networkidle2' });
      await delay(2500);
      await page.screenshot({ path: path.join(screenshotDir, 'pos_feedback.png') });
      console.log('Captured pos_feedback.png');
    }

    // Logout Org Admin
    await clearStorage(page);

    // -------------------------------------------------------------
    // 5. RESTRICTED EMPLOYEE FLOW (Arjun Rao - Waiter/Chef)
    // -------------------------------------------------------------
    console.log('--- 5. Restricted Employee Flow ---');
    await fillAndLogin(page, 'arjun.rao@spiceroutekitchen.com', 'Employee@123');
    await delay(3000);
    await page.screenshot({ path: path.join(screenshotDir, 'employee_sidebar_restricted.png') });
    console.log('Captured employee_sidebar_restricted.png');

    // Logout Employee
    await clearStorage(page);

    // -------------------------------------------------------------
    // 6. PUBLIC / CUSTOMER-FACING FLOW (Unauthenticated)
    // -------------------------------------------------------------
    console.log('--- 6. Public Customer Flow ---');

    // QR Menu
    await page.goto('http://localhost:3000/menu/spice-route-kitchen', { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'public_qr_menu.png') });
    console.log('Captured public_qr_menu.png');

    // Call Waiter Screen (Table-locked menu scan when table occupied)
    await page.goto('http://localhost:3000/menu/spice-route-kitchen?table=1', { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'public_call_waiter.png') });
    console.log('Captured public_call_waiter.png');

    // Order Tracking Page
    await page.goto('http://localhost:3000/track/66c8f1e29a8b1c0012345678', { waitUntil: 'networkidle2' });
    await delay(2500);
    await page.screenshot({ path: path.join(screenshotDir, 'public_order_tracking.png') });
    console.log('Captured public_order_tracking.png');

    console.log('ALL SCREENSHOTS CAPTURED SUCCESSFULLY!');

  } catch (error) {
    console.error('An error occurred during capture:', error);
  } finally {
    console.log('Closing browser...');
    await browser.close();
  }
}

run();

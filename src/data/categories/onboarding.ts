import type { CategoryGroup } from '../docsData';

// Staff playbook: setting up a new restaurant on OutletOps POS, start to go-live.
// Screenshots live in /public/screenshots/onboarding (taken from the demo outlet).
const IMG = '/screenshots/onboarding/';

export const onboarding: CategoryGroup = {
  id: 'restaurant-onboarding',
  name: 'Restaurant Onboarding (Staff)',
  articles: [
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-overview',
      name: '0. Overview & what to collect',
      breadcrumbs: ['Restaurant Onboarding', 'Overview'],
      description:
        'The full order of work to bring a new restaurant live on the POS, and the information to collect from the owner before you start.',
      roles: ['OutletOps onboarding staff'],
      sections: [
        {
          id: 'onb-order',
          title: 'The order of work',
          content: [
            'Do the steps in this order. Each one needs the one before it. For example, you cannot put a category in the Bar group before the category exists, and waiters cannot log in before their role exists.',
          ],
          steps: [
            'Create the organization (Superadmin).',
            'Owner logs in. Fill General settings: name, address, phone, logo, UPI ID.',
            'Billing & Taxes: GSTIN, tax rates, Food & Bar tax, bill and kitchen ticket layout.',
            'Menu: categories, items, prices, tax per item where needed, Kitchen Display station per category.',
            'Tables and floors. Print the table QR codes.',
            'Roles and staff accounts.',
            'Payments: QR online payment switch, payment gateway (optional).',
            'Printer setup on the counter computer.',
            'Test run: place, cook, bill, pay and print at least 3 test orders.',
            'Go-live day, then the first-week follow-up.',
          ],
          callout: {
            type: 'tip',
            title: 'Time needed',
            content:
              'A typical restaurant takes 2–3 hours on site if the menu file is ready. Most of the time goes into the menu. Ask for the menu in advance and import it before the visit (see step 4).',
          },
        },
        {
          id: 'onb-collect',
          title: 'Collect this from the owner before the visit',
          content: ['Send this list on WhatsApp a day before. Missing items are the most common reason a go-live slips.'],
          bullets: [
            'Legal business name, and the name to print on the bill (can be different).',
            'Full address with state and PIN code, outlet phone number, owner email and mobile.',
            'GSTIN (15 characters), if they have one. Ask whether they are a regular GST dealer or in the Composition Scheme.',
            'FSSAI licence number (14 digits). It prints on the bill.',
            'Logo (PNG or JPG, square works best).',
            'Full menu with categories and prices. Ask: "Are your menu prices with tax included, or is tax added on top?"',
            'Which items are alcohol (beer, wine, spirits). Liquor gets state VAT, not GST.',
            'Tables: how many, seats per table, and which floor or section (Ground, First Floor, Terrace…).',
            'Staff list: name, mobile, email (optional), and job (waiter, cashier, chef, manager).',
            'Thermal printer model and roll width: 58 mm (2 inch) or 80 mm (3 inch).',
            'UPI ID for the bill QR (e.g. name@okhdfcbank). Razorpay keys if they want online payment checked automatically.',
            'Policies: Do they give discounts? Who may give them? Do they add a late-night charge?',
          ],
        },
        {
          id: 'onb-golden-rules',
          title: 'Golden rules',
          content: [],
          bullets: [
            'Never share one login between people. Every staff member gets their own account, so the activity log and voids show who did what.',
            'Only the owner should hold the Admin login. Managers get the Manager role.',
            'Never type tax rates from memory. Use the rates the owner\'s CA gives. If unsure, use the defaults in this guide and write it in your visit notes.',
            'Do not run test orders in a live outlet after go-live. Finish all tests before the first real customer.',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-create-org',
      name: '1. Create the organization',
      path: '/superadmin/organizations/create',
      breadcrumbs: ['Restaurant Onboarding', 'Create the organization'],
      description: 'Done by a Superadmin. Creates the restaurant, picks its modules and creates the owner\'s Admin login.',
      roles: ['Superadmin'],
      screenshot: IMG + '21_create_org_basics.png',
      sections: [
        {
          id: 'onb-wizard',
          title: 'The 5-step wizard',
          content: ['Go to Superadmin → Organizations → Create (Onboard New Organization). The wizard has 5 steps.'],
          steps: [
            'Basics: choose "Restaurant / F&B". Enter Organization Name, URL Slug, Contact Email, Contact Phone, Business Address. GST Number, PAN and Logo are optional here.',
            'Details: FSSAI licence, number of tables, cuisine type, operating hours. These are for our records. They do not create tables.',
            'Modules: switch on "Point of Sale". Add HR, Inventory, Payroll or AI Assistant only if the client bought them.',
            'Billing: the client\'s subscription for OutletOps itself (Monthly / Quarterly / Annual, start date, due days, reminders). This is not the restaurant\'s customer bill.',
            'Review: check everything, then create. Note down the Admin username and password you set. You will hand them to the owner.',
          ],
          callout: {
            type: 'warning',
            title: 'The URL slug is permanent',
            content:
              'The slug goes into the public menu link and every table QR code (…/menu/<slug>?table=…). Pick it carefully, in lowercase with dashes, like "burger-house-delhi". If you change it later, every printed QR code stops working.',
          },
        },
        {
          id: 'onb-gst-in-wizard',
          title: 'GST number in the wizard vs. on the bill',
          content: [
            'The GST Number typed in the wizard is saved on the organization record only. The GSTIN that prints on the bill comes from Settings → Billing & Taxes → GST Configuration. Always enter it there too (step 3).',
          ],
        },
        {
          id: 'onb-sa-list',
          title: 'Check the organization was created',
          content: [
            'Open Superadmin → Organizations. The new outlet should be listed as Active. Open it to see the Overview, Module Access, Pricing and Settings tabs. Use Module Access if you need to switch a module or a single POS feature on or off later.',
          ],
          screenshot: IMG + '20_sa_organizations.png',
          screenshotCaption: 'Superadmin → Organizations',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-general',
      name: '2. Owner login & General settings',
      path: '/client/:orgId/settings?tab=general',
      breadcrumbs: ['Restaurant Onboarding', 'General settings'],
      description: 'Log in as the new owner and fill the outlet\'s basic details.',
      roles: ['Admin (owner)'],
      screenshot: IMG + '02_settings_general.png',
      sections: [
        {
          id: 'onb-first-login',
          title: 'First login',
          content: [],
          steps: [
            'Open the OutletOps web app and log in with the Admin email and password from step 1.',
            'You land on the Admin home. The left menu has POS, Task, Inventory, Settings and so on. "POS" opens the restaurant screens.',
            'Ask the owner to change the password from their profile while you are there. Do not keep their password in your notes.',
          ],
          screenshot: IMG + '01_admin_dashboard.png',
          screenshotCaption: 'Admin home after the owner logs in',
        },
        {
          id: 'onb-general-tab',
          title: 'Settings → General',
          content: ['Open Settings → General and fill in:'],
          bullets: [
            'Name, phone, email and address. These print at the top of the bill.',
            'Logo. Upload a clear PNG. It shows on the bill (if switched on), the QR menu and the dashboard.',
            'UPI ID. Used for the "Scan & pay" QR on the printed bill.',
            'Google Review Link (optional). Used to ask happy customers for a review.',
            'Bill print buttons. Keep on unless the outlet never prints.',
          ],
        },
        {
          id: 'onb-appearance',
          title: 'Settings → Appearance (optional)',
          content: [
            'Theme colours and the storefront (public QR menu) look. Most clients are happy with the defaults. Change only if the owner asks.',
          ],
          screenshot: IMG + '05_settings_appearance.png',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-billing-taxes',
      name: '3. Billing & Taxes (GST, VAT, bill layout)',
      path: '/client/:orgId/settings?tab=billing',
      breadcrumbs: ['Restaurant Onboarding', 'Billing & Taxes'],
      description:
        'The most important step. Wrong settings here mean wrong bills. It has three parts: GST & tax rates, Food & Bar billing, and Bill & receipt.',
      roles: ['Admin (owner)'],
      screenshot: IMG + '03_billing_taxes.png',
      sections: [
        {
          id: 'onb-gst',
          title: 'A. GST Configuration',
          content: ['Settings → Billing & Taxes → "GST & tax rates".'],
          steps: [
            'Switch GST to Enabled if the restaurant charges GST.',
            'GSTIN: type the 15-character number exactly. OutletOps checks the last character (check digit) and shows the state from the first two digits, e.g. "Kerala (32)". If it says the number looks wrong, ask the owner to read it again from the GST certificate.',
            'Business Name (as on GST) and Registered Address: copy exactly from the GST certificate.',
            'Tax Type: CGST+SGST (intra-state) for normal dine-in. In union territories without a legislature (Chandigarh, Ladakh, Dadra & Nagar Haveli and Daman & Diu, Andaman & Nicobar, Lakshadweep) the bill automatically prints UTGST instead of SGST. Delhi and Puducherry use normal SGST.',
            'Tax Inclusive: OFF if menu prices are before tax (tax added on top, most common). ON if the menu price already includes tax.',
            'Composition Scheme: ON only if the owner is a Composition dealer. Then no GST is added and the invoice prints as "Bill of Supply".',
            'Click Save GST Settings.',
          ],
          callout: {
            type: 'warning',
            title: 'No GSTIN but owner wants to charge tax?',
            content:
              'OutletOps does not block this, but it shows a warning. Explain to the owner that charging GST without a GSTIN is their legal responsibility. Note it in your visit report.',
          },
        },
        {
          id: 'onb-rates',
          title: 'B. Tax rates',
          content: [
            'Below the GST box is the Tax Rates list. Use Quick add: GST 0%, 5%, 18%, 40%, or Custom. Mark one rate as default. The default applies to every item that has no rate of its own.',
          ],
          bullets: [
            'Standalone restaurants (food, soft drinks, tea, coffee): usually GST 5% as the default.',
            'Restaurants inside hotels with room tariff above ₹7,500, and some outdoor catering: often 18%. Confirm with the owner\'s CA.',
            'Liquor: create a VAT rate (Custom) with the state\'s VAT percentage, e.g. "Kerala VAT". Do NOT put alcohol on GST.',
          ],
        },
        {
          id: 'onb-food-bar',
          title: 'C. Food & Bar billing (outlets that serve alcohol)',
          content: [
            'Open "Food & Bar billing". Every category belongs to one group: Food, Bar or Other. Each group can have its own tax rate and its own "tax added on top / included" setting.',
            'How the rate for an item is picked, in order: (1) the item\'s own rate, if set (called "VAT rate" on Bar items, "GST rate" on others); (2) its group\'s rate, if "Separate Food & Bar tax" is ON; (3) the outlet default rate.',
          ],
          steps: [
            'At the bottom, under "Which group is each category in?", set every alcohol category to Bar. Soft drinks, mocktails, tea and coffee stay in Food.',
            'Set the Bar row\'s Tax rate to the VAT rate you created. The orange note "Liquor is outside GST…" goes away once Bar has a VAT rate.',
            'Leave Food on "Outlet default (GST 5%)" unless the CA says otherwise.',
            'Click Save group settings, then switch "Separate Food & Bar tax" ON.',
            'Do not give alcohol items a GST rate in the Menu. An item\'s own rate beats the Bar group, so it would get GST instead of VAT. On a Bar item the field is called "VAT rate"; leave it empty so the Bar group\'s VAT applies. GST rates there are only for non-alcoholic drinks.',
            'If "Separate Food & Bar tax" stays OFF, liquor gets the default GST unless each liquor item has a VAT rate picked. The menu item form shows an orange warning in that case.',
          ],
          screenshot: IMG + '03b_food_bar.png',
          screenshotCaption: 'Food & Bar billing: Bar group with its own tax rate',
          callout: {
            type: 'note',
            title: 'Bills with both food and liquor',
            content:
              'When Separate Food & Bar tax is ON, the bill prints Food and Bar as separate sections, each with its own tax lines (GST for food, VAT for bar). The Day-End report also splits sales by section.',
          },
        },
        {
          id: 'onb-discounts-latenight',
          title: 'D. Discounts and late-night charge',
          content: [],
          bullets: [
            'Food and Bar discounts: given from the POS bill window as % or ₹, with a reason. Only the owner (Admin) can give them by default. A bill has either a coupon or Food/Bar discounts, not both. Needs "Separate Food & Bar tax" ON.',
            'Late-night charge: set the time window and amount, then switch ON. Staff add it to a bill by hand during the window. It is never added automatically, and can be removed if the customer asks.',
          ],
        },
        {
          id: 'onb-bill-receipt',
          title: 'E. Bill & receipt',
          content: ['Open "Bill & receipt". The preview on the right updates as you change settings. Use it to show the owner their bill.'],
          steps: [
            'Printer paper: 58 mm (2 inch) or 80 mm (3 inch), matching the roll in their printer. Text size Normal.',
            'Top of the bill: optional line under the name (e.g. "Pure Veg · Since 1985"), FSSAI licence no.',
            'Bill number prefix (max 4 letters, e.g. INV) → bills look like INV-202612-0001. SAC code 996331 only if their accountant asks.',
            'Show on the bill: Logo, Address, Phone, GSTIN, Table number, Customer name, How it was paid, CGST/SGST split. Keep all ON for GST outlets.',
            'Bottom message, e.g. "Thank you for dining with us!".',
            'UPI pay QR on the bill: switch ON and check the UPI ID. Money goes straight to that UPI ID\'s bank account.',
            'Kitchen tickets (KOT): switch ON if the kitchen uses printed tickets, and set copies per ticket.',
          ],
          screenshot: IMG + '03c_bill_receipt.png',
          screenshotCaption: 'Bill & receipt with live 80 mm preview',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-menu',
      name: '4. Menu setup',
      path: '/pos/:orgId/menu',
      breadcrumbs: ['Restaurant Onboarding', 'Menu setup'],
      description: 'Create categories and items, set prices and taxes, and route each category to the right Kitchen Display station.',
      roles: ['Admin', 'Manager'],
      screenshot: IMG + '09_menu.png',
      sections: [
        {
          id: 'onb-menu-import',
          title: 'Fastest way: import the menu',
          content: ['POS → Menu Manager → Import.'],
          bullets: [
            'Import from a file: download the OutletOps CSV template, fill it in Excel or Google Sheets (keep the column names exactly), save as CSV, upload.',
            'Copy from another outlet: for chains. Copies the menu from a sister outlet of the same owner.',
            'After import, open a few items and check name, price and category.',
          ],
        },
        {
          id: 'onb-menu-categories',
          title: 'Categories',
          content: ['Click "Categories" in Menu Manager.'],
          bullets: [
            'Reorder with the arrows. This is the order on the POS and the QR menu.',
            'Turn off "Veg / Egg / Non-Veg" for categories where it does not apply (Bar, Soft Drinks, Packaged Goods).',
            'Kitchen Display station: send drinks categories to "Bar" and food to "Kitchen", so the bartender only sees drink tickets.',
            'Category names are matched without caring about capital letters, so "Starters" and "starters" are the same category. Avoid near-duplicates like "Starter" and "Starters".',
          ],
          screenshot: IMG + '11_manage_categories.png',
          screenshotCaption: 'Manage categories: order, veg tag and Kitchen Display station',
        },
        {
          id: 'onb-menu-items',
          title: 'Adding an item by hand',
          content: ['Click "+ Add item". Fields:'],
          bullets: [
            'Item name, Price (₹), Category.',
            'Veg / Egg / Non-Veg, Spice level, Prep time (min), Description, Photo.',
            'Tax rate: called "GST rate" for food and "VAT rate" for Bar categories. Leave it EMPTY for normal items; the box shows which rate will be used. Set it only for special items (e.g. a packaged item at GST 18%). If an orange warning appears under it, the item would get the wrong kind of tax: follow what it says.',
            'Discount (%): a standing discount shown with the old price crossed out.',
            'On the menu: switch off to hide an item when it runs out.',
          ],
        },
        {
          id: 'onb-change-prices',
          title: 'Change all prices at once',
          content: [
            '"Change prices" raises or lowers prices by a percentage (−50% to +100%), for all or some categories, with rounding to ₹1, ₹5 or ₹10. Nothing changes until you Preview and then Apply. An Undo is available right after applying.',
          ],
          screenshot: IMG + '10_change_prices.png',
          screenshotCaption: 'Change prices: preview first, then apply',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-tables',
      name: '5. Tables & QR codes',
      path: '/pos/:orgId/tables',
      breadcrumbs: ['Restaurant Onboarding', 'Tables & QR codes'],
      description: 'Create every table with its seats and floor, then download and print each table\'s QR code.',
      roles: ['Admin', 'Manager'],
      screenshot: IMG + '12_tables.png',
      sections: [
        {
          id: 'onb-add-tables',
          title: 'Add tables',
          content: [],
          steps: [
            'POS → Table Manager → "+ Add table".',
            'Table number (use the number painted on the real table), seats, and floor (e.g. Ground, First Floor). Use the same floor spelling every time.',
            'Repeat for every table. Check the totals at the top (tables and seats) against the owner\'s count.',
          ],
        },
        {
          id: 'onb-table-qr',
          title: 'Print the table QR codes',
          content: [
            'Click "QR code" on a table. There are two codes: Menu (opens the online menu in the browser, with the table already picked) and WhatsApp (order over WhatsApp chat). Click Download PNG and print. Stick the code on the right table. A QR on the wrong table sends orders to the wrong table.',
          ],
          screenshot: IMG + '12b_table_qr.png',
          screenshotCaption: 'Per-table QR codes',
          callout: {
            type: 'tip',
            title: 'Test every QR',
            content: 'Scan each printed code with your phone before you leave. The menu should open and show the correct table.',
          },
        },
        {
          id: 'onb-qr-menu',
          title: 'What the customer sees',
          content: ['The public QR menu shows categories, most-ordered dishes, veg filter and search. Customers add items and place the order. It appears on the POS and the Kitchen Display.'],
          screenshot: IMG + '19b_qr_menu_mobile.png',
          screenshotCaption: 'QR menu on a phone',
          callout: {
            type: 'warning',
            title: 'Online payment on the QR menu',
            content:
              'For outlets where tax is added on top of menu prices (Tax Inclusive OFF), keep "Online payment on QR menu" OFF for now. Customers still order by QR and pay at the table or counter from the POS bill. Check with the OutletOps team before turning it on.',
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-staff',
      name: '6. Roles & staff accounts',
      path: '/client/:orgId/roles',
      breadcrumbs: ['Restaurant Onboarding', 'Roles & staff'],
      description: 'Create a role for each job, choose what it can open, then add each staff member with their own login.',
      roles: ['Admin'],
      screenshot: IMG + '06_roles.png',
      sections: [
        {
          id: 'onb-roles',
          title: 'Roles',
          content: [
            'Open Roles from the left menu (Role Management) → Create Role. Start from a quick-start template, then adjust. A role with "No Features Set" can log in but sees nothing. Always tick its features.',
          ],
          bullets: [
            'Waiter: Waiter View (take orders, tables).',
            'Cashier: Waiter View + Expense Tracker (bills, payments, expenses).',
            'Kitchen Staff: Kitchen Display + Bar Display.',
            'Manager: almost everything (menu, tables, reports, staff).',
            'Turn on "Mobile access" for roles that will use the phone app (waiters, kitchen).',
          ],
          callout: {
            type: 'note',
            title: 'Discounts and comps are owner-only',
            content:
              'Giving discounts and complimentary items needs a permission that custom roles do not get by default. If the owner wants a manager to give discounts, raise it with the OutletOps tech team. Do not share the owner\'s login.',
          },
        },
        {
          id: 'onb-employees',
          title: 'Add staff',
          content: ['Employees → Add Employee. Four short steps:'],
          steps: [
            'Basic Info: full name, username, email, phone, initial password (leave blank for the default Employee@123; ask staff to change it).',
            'Job Details: role (from above), position, hire date.',
            'Compensation: salary, leaves (only if they use Payroll).',
            'KYC / Legal: ID proof, bank and emergency contact (optional).',
          ],
          screenshot: IMG + '08_add_employee.png',
          screenshotCaption: 'Add New Employee',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-payments',
      name: '7. Payments',
      path: '/client/:orgId/settings?tab=payments',
      breadcrumbs: ['Restaurant Onboarding', 'Payments'],
      description: 'Decide how the outlet collects money: cash, UPI QR on the bill, card, and an optional payment gateway.',
      roles: ['Admin'],
      screenshot: IMG + '04_settings_payments.png',
      sections: [
        {
          id: 'onb-pay-options',
          title: 'Options',
          content: [],
          bullets: [
            'Cash, UPI and Card: always available in the POS "Collect Payment" step. Staff choose how the customer paid.',
            'Credit (Khata): for regular customers who pay later. Set up under Customers.',
            'UPI QR on the printed bill: turned on in Bill & receipt (step 3E).',
            'Online payment on QR menu: lets QR customers pay online. See the note in step 5 before turning it on.',
            'Razorpay gateway (optional): paste the Key ID, Key Secret and Webhook Secret from the owner\'s Razorpay account, and add the shown Webhook URL in the Razorpay dashboard. Then payments are confirmed by Razorpay, not by a staff tap.',
          ],
          callout: {
            type: 'warning',
            title: 'Keys are secret',
            content: 'Never send Razorpay keys on WhatsApp groups or keep them in your notes. Let the owner paste them, or type them in front of the owner.',
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-printer',
      name: '8. Printer setup',
      breadcrumbs: ['Restaurant Onboarding', 'Printer setup'],
      description: 'OutletOps prints the bill and kitchen tickets through the browser\'s print window, sized exactly to the thermal roll.',
      roles: ['Onboarding staff'],
      sections: [
        {
          id: 'onb-printer-steps',
          title: 'Counter computer',
          content: [],
          steps: [
            'Install the printer\'s Windows driver (from the box CD or the maker\'s website). Print a Windows test page.',
            'In the driver\'s printing preferences, set the paper to the roll width (58 or 80 mm).',
            'Use Google Chrome. Print one bill. In the print window choose the thermal printer, Margins: None, Scale: 100%, untick "Headers and footers". Chrome remembers this.',
            'Set the same width in Settings → Billing & Taxes → Bill & receipt → Printer paper.',
            'For kitchen tickets, print a KOT from an order ("Print KOT"). If the kitchen has its own printer, print to that printer.',
          ],
          callout: {
            type: 'tip',
            title: 'No printer yet?',
            content: 'Use "Open receipt as PDF" in the bill window, or share the bill on WhatsApp. The outlet can go live and add a printer later.',
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-test-run',
      name: '9. Test run (before go-live)',
      path: '/pos/:orgId/waiter',
      breadcrumbs: ['Restaurant Onboarding', 'Test run'],
      description: 'Run real orders through the whole flow, with the owner watching, and check every number on the bill.',
      roles: ['Onboarding staff', 'Owner'],
      screenshot: IMG + '14b_order_cart.png',
      sections: [
        {
          id: 'onb-test-flow',
          title: 'One full order',
          content: [],
          steps: [
            'Log in as a Waiter account. POS → Table & Orders → pick a table.',
            'Add 3–4 items (include one Bar item if they serve alcohol). Check the Billing Summary: subtotal, CGST, SGST (or VAT for bar), total.',
            'Send to Kitchen. Open Kitchen Display on another screen: the ticket should appear; food on Kitchen, drinks on Bar. Mark it cooking, then ready.',
            'Log in as Cashier. Open the bill, print it, and check: name, address, GSTIN, FSSAI, table, items, tax lines, total, UPI QR.',
            'Collect Payment (try Cash once and UPI once). The table should go back to Available.',
            'Place one order from a table QR code with your phone. It should appear on the POS for that table.',
          ],
          screenshot: IMG + '15_kitchen.png',
          screenshotCaption: 'Kitchen Display: tickets by station',
        },
        {
          id: 'onb-test-check',
          title: 'Check the bill by hand',
          content: [
            'Example with tax added on top at 5%: items ₹385 → CGST 2.5% ₹9.63 + SGST 2.5% ₹9.63 → total ₹404.26. Do this with a calculator in front of the owner. If any line is wrong, stop and fix Billing & Taxes before go-live.',
          ],
        },
        {
          id: 'onb-test-clean',
          title: 'After testing',
          content: [
            'Tell the owner the test orders will appear in today\'s sales. Do the test run the day before go-live where possible, so day one starts clean.',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-golive',
      name: '10. Go-live & first week',
      path: '/pos/:orgId/dashboard',
      breadcrumbs: ['Restaurant Onboarding', 'Go-live'],
      description: 'The go-live checklist, staff training, and what to check in the first week.',
      roles: ['Onboarding staff'],
      screenshot: IMG + '18_pos_dashboard.png',
      sections: [
        {
          id: 'onb-checklist',
          title: 'Go-live checklist',
          content: ['Tick all of these before you leave the outlet:'],
          bullets: [
            'GSTIN shows the correct state and no warning in Billing & Taxes.',
            'Alcohol categories are in the Bar group with a VAT rate (if they serve alcohol).',
            'Every menu item has the right price and category. Out-of-stock items switched off.',
            'All tables created. Every QR code printed, stuck on the right table, and scanned once.',
            'Every staff member can log in with their own account and sees only their screens.',
            'Printer prints a full bill without cut-off edges. KOT prints if they use it.',
            'Test bill checked by hand with the owner.',
            'Online QR payment OFF for tax-added-on-top outlets (see step 5).',
            'Owner has their Admin login and has changed the password.',
          ],
        },
        {
          id: 'onb-training',
          title: 'Train the staff (30 minutes)',
          content: [],
          bullets: [
            'Waiters: open a table, add items, notes, send to kitchen, add more items later (sends a new KOT).',
            'Kitchen: read tickets, start cooking, mark ready, Kitchen vs Bar filter.',
            'Cashier: print bill, collect payment (cash / UPI / card / credit), reprint, void an item.',
            'Owner: menu changes, switching items off, discounts, late-night charge, dashboard and reports.',
          ],
        },
        {
          id: 'onb-first-week',
          title: 'First week follow-up',
          content: [],
          bullets: [
            'Day 1 evening: call the owner. Check the POS Dashboard totals match their cash and UPI.',
            'Day 2–3: look at voided items and staff questions. Fix menu mistakes.',
            'Day 7: review the week with the owner. Note any feature requests for the product team.',
          ],
          callout: {
            type: 'note',
            title: 'If Day-End / GST Summary say "Access Restricted"',
            content:
              'Report it to the OutletOps tech team with the outlet name. Do not give the owner a superadmin login as a workaround.',
          },
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'onb-faq',
      name: '11. Troubleshooting',
      breadcrumbs: ['Restaurant Onboarding', 'Troubleshooting'],
      description: 'Common problems during onboarding and what to do.',
      roles: ['Onboarding staff'],
      sections: [
        {
          id: 'onb-faq-list',
          title: 'Problems and fixes',
          content: [],
          bullets: [
            'Beer shows CGST/SGST instead of VAT → its category is not in the Bar group, OR "Separate Food & Bar tax" is OFF, OR the item has its own GST rate. Fix in that order.',
            '"Saved GSTIN looks wrong" → a typo. Compare each character with the GST certificate (0 vs O, 1 vs I).',
            'Staff logs in but sees an empty screen → their role has "No Features Set". Edit the role and tick features.',
            'Order not showing on Kitchen Display → check the category\'s Kitchen Display station, and that Kitchen Display is enabled for the outlet.',
            'Bill is cut off at the sides → printer paper size in the driver, Chrome Margins: None, Scale 100%, and the same width in Bill & receipt.',
            'QR opens the wrong outlet or a 404 → the slug was changed after printing. Reprint all QR codes.',
            'Two categories with the same name → rename or merge them in Categories. Do not delete a category that still has items.',
          ],
        },
      ],
    },
  ],
};

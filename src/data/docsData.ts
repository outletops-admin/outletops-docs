export type CalloutType = 'note' | 'tip' | 'warning';

export interface DocCallout {
  type: CalloutType;
  title: string;
  content: string;
}

export interface DocSection {
  id: string;
  title: string;
  content: string[];
  bullets?: string[];
  callout?: DocCallout;
}

export interface ArticleDetail {
  id: string;
  name: string;
  path?: string;
  roles?: string[];
  moduleKey?: string;
  pageSlug?: string;
  breadcrumbs: string[];
  description: string;
  screenshot?: string;
  sections: DocSection[];
}

export interface CategoryGroup {
  id: string;
  name: string;
  articles: ArticleDetail[];
}

export const docsData: CategoryGroup[] = [
  {
    id: "getting-started",
    name: "Getting Started",
    articles: [
      {
        id: "system-overview",
        name: "System Overview",
        breadcrumbs: ["Getting Started", "System Overview"],
        description: "An operational introduction to the OutletOps restaurant management ecosystem, detailing modular coordination and core data routing.",
        screenshot: "/src/assets/screenshots/login.png",
        sections: [
          {
            id: "ecosystem-intro",
            title: "What is OutletOps?",
            content: [
              "OutletOps is a unified management and Point of Sale (POS) system built specifically for the food and beverage industry, including restaurants, QSR chains, cafes, and bars.",
              "Instead of managing multiple disconnected tools for employee time tracking, food inventory, checkout counters, and aggregator orders, OutletOps bundles everything into a single secure platform."
            ],
            callout: {
              type: "tip",
              title: "Operational Efficiency",
              content: "By centralizing operations, you reduce register leakage, eliminate order delays, and automate your inventory reorder cycles."
            }
          },
          {
            id: "system-architecture",
            title: "Modular Architecture",
            content: [
              "OutletOps operates as a multi-tenant platform composed of three main interfaces:",
              "1. Superadmin Dashboard: Used by brand executives to manage franchise branches and billing scopes.",
              "2. Management Backend (HRM & Inventory): Used by managers to build rosters, approve expenses, and check safety stock levels.",
              "3. POS Operations Registers: Touchscreen interfaces optimized for waiters (table orders) and chefs (KDS monitors)."
            ]
          }
        ]
      },
      {
        id: "initial-setup-checklist",
        name: "Initial Setup Checklist",
        breadcrumbs: ["Getting Started", "Initial Setup"],
        description: "Complete these steps to set up your restaurant's tax registry, floor layout plans, menu catalog, and employee logins.",
        sections: [
          {
            id: "tax-and-legal-setup",
            title: "1. Brand Details & Taxes Configuration",
            content: [
              "Before take-off, open the Management Backend and navigate to General Settings. You must set up tax rules so register calculations match regional legal receipts:",
              "Input your brand's legal business name and outlet address. This text appears exactly at the top of printed bills.",
              "Type in your regional GSTIN or tax registration number.",
              "Configure your standard VAT or GST tax rate (e.g. 5% for standard dine-in, 18% if serving alcohol)."
            ],
            callout: {
              type: "warning",
              title: "Warning",
              content: "If tax settings are left unconfigured, checkout terminals will default to 0% tax, which could result in regulatory audit errors."
            }
          },
          {
            id: "floor-layout-design",
            title: "2. Seating & Floor Layouts",
            content: [
              "Create virtual floor maps to help waitstaff monitor vacant and occupied tables. Open POS Operations → Table Layout Manager:",
              "Define Seating Sections (e.g., Ground Floor, Rooftop AC, Outdoor Garden).",
              "Add tables, allocate seat capacities, and specify table numbers.",
              "Download generated table QR codes to allow customers to order from their tables."
            ]
          },
          {
            id: "menu-catalog-setup",
            title: "3. Uploading the Menu",
            content: [
              "Populate menu items by navigating to POS Operations → Menu Catalog Manager:",
              "Create categories first (e.g. Appetizers, Main Course, Shakes).",
              "Add menu items with prices and link them to their category.",
              "Toggle vegetarian/non-vegetarian filters to help waitstaff answer customer queries."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "superadmin-portal",
    name: "Superadmin Control",
    articles: [
      {
        id: "superadmin-dashboard",
        name: "Operations Dashboard",
        path: "/superadmin/dashboard",
        breadcrumbs: ["Superadmin Control", "Operations Dashboard"],
        description: "Global monitoring dashboard displaying multi-tenant statistics, billing indicators, and core platform diagnostics.",
        screenshot: "/src/assets/screenshots/superadmin_dashboard.png",
        sections: [
          {
            id: "sa-metrics",
            title: "Aggregate Performance Metrics",
            content: [
              "The Operations Dashboard provides a high-level view of all onboarded restaurant locations:",
              "Total Organizations: Count of active tenant instances (restaurant chains/franchises).",
              "Monthly Recurring Revenue (MRR): Summarized subscription billing income.",
              "Active Registers: Count of POS terminals currently processing transactions.",
              "Live Ticket Feed: Summary of unresolved support requests submitted by restaurant managers."
            ]
          }
        ]
      },
      {
        id: "organizations-list",
        name: "Organizations Directory",
        path: "/superadmin/organizations",
        breadcrumbs: ["Superadmin Control", "Organizations Manager"],
        description: "Manage, review, suspend, or upgrade active restaurant tenant accounts.",
        screenshot: "/src/assets/screenshots/superadmin_dashboard.png",
        sections: [
          {
            id: "tenant-management",
            title: "Directory Actions",
            content: [
              "Find individual restaurant profiles by owner name, email address, or subdomain slug.",
              "Active/Suspended Toggle: Toggling this off immediately disables terminal logins for the select brand (useful for billing disputes).",
              "Details Button: Inspect active staff count, active menu categories, and invoice logs."
            ]
          }
        ]
      },
      {
        id: "create-organization",
        name: "Provision Brand Wizard",
        path: "/superadmin/organizations/create",
        breadcrumbs: ["Superadmin Control", "Provision Brand"],
        description: "Initialize a new restaurant franchise instance, define domain slugs, and set admin credentials.",
        screenshot: "/src/assets/screenshots/superadmin_dashboard.png",
        sections: [
          {
            id: "provision-steps",
            title: "Configuring a Brand Profile",
            content: [
              "Brand Name: Legal name printed on bills (e.g. Spice Route Kitchen).",
              "Subdomain Slug: Alphanumeric subdomain used to route requests (e.g., `spiceroute` maps to `spiceroute.outletops.com`).",
              "Taxes & Currency: Default currency code and primary GST details.",
              "Module Configuration: Check module boxes (MAIN, POS, HRM, PAYROLL) to enable or disable features based on their subscription tier."
            ],
            callout: {
              type: "warning",
              title: "URL Slug Constraints",
              content: "Double-check slug spelling before finalizing. Subdomain URLs partition databases and cannot be modified later without data migration."
            }
          }
        ]
      },
      {
        id: "global-roles",
        name: "Global Roles Manager",
        path: "/superadmin/global-roles",
        breadcrumbs: ["Superadmin Control", "Global Roles"],
        description: "Predefine employee roles (Waiter, Cashier, Chef) so restaurant managers can assign them immediately.",
        screenshot: "/src/assets/screenshots/superadmin_roles.png",
        sections: [
          {
            id: "global-roles-setup",
            title: "Publishing Roles",
            content: [
              "Create standard role templates that are pushed to all client instances automatically.",
              "Default Permissions: Select check-boxes for allowed dashboard paths (e.g., Waiters can only view POS table maps).",
              "Sync Action: Tapping 'Sync Templates' deploys the default templates to all locations immediately."
            ]
          }
        ]
      },
      {
        id: "modules-config",
        name: "Platform Modules Config",
        path: "/superadmin/modules",
        breadcrumbs: ["Superadmin Control", "Modules Config"],
        description: "Toggle experimental features, manage storage limits, and manage API tokens.",
        sections: [
          {
            id: "modules-options",
            title: "Feature Flags & Limits",
            content: [
              "Superadmins can configure system limits for each module:",
              "Staff limits: Maximum employees allowed per subscription tier.",
              "Menu limits: Maximum active menu items allowed in the POS database.",
              "Feature switches: Turn on new features like AI Forecasting or SMS notifications for selected beta test locations."
            ]
          }
        ]
      },
      {
        id: "seasonal-themes",
        name: "Seasonal Themes",
        path: "/superadmin/themes",
        breadcrumbs: ["Superadmin Control", "Seasonal Themes"],
        description: "Schedule system-wide visual changes (e.g. holiday banners, seasonal color themes).",
        sections: [
          {
            id: "themes-scheduling",
            title: "Customizing Portal Visuals",
            content: [
              "Set primary, secondary, and background colors to apply visual changes across all terminals.",
              "Configure starting and ending dates to automate theme transitions.",
              "Upload custom login branding graphics for seasonal campaigns."
            ]
          }
        ]
      },
      {
        id: "superadmin-settings",
        name: "System Settings",
        path: "/superadmin/settings",
        breadcrumbs: ["Superadmin Control", "System Settings"],
        description: "Configure system preferences, SMTP mail servers, and database backup targets.",
        screenshot: "/src/assets/screenshots/superadmin_settings.png",
        sections: [
          {
            id: "system-configs",
            title: "Mail Relays & Backups",
            content: [
              "SMTP configuration: Enter hostname, port, and credentials to send transactional emails (invoices, password resets).",
              "Database backup schedule: Set automated daily backups to cloud storage buckets.",
              "API credentials: Change key strings for SMS portals and maps API integrations."
            ]
          }
        ]
      },
      {
        id: "live-support-hub",
        name: "Live Support Hub",
        path: "/superadmin/live-support",
        breadcrumbs: ["Superadmin Control", "Live Support"],
        description: "Real-time support portal to chat with restaurant managers and resolve platform issues.",
        sections: [
          {
            id: "support-features",
            title: "Operational Support Desk",
            content: [
              "View active support tickets with status indicators (Open, In-Progress, Resolved).",
              "Chat interface: Send messages, screenshots, and troubleshooting links directly to restaurant managers.",
              "Assign tickets to support agents to track resolution times."
            ]
          }
        ]
      },
      {
        id: "payments-invoices",
        name: "Payments & Invoices",
        path: "/superadmin/payments",
        breadcrumbs: ["Superadmin Control", "Payments & Invoices"],
        description: "Track tenant subscriptions, payments, and generate monthly invoices.",
        sections: [
          {
            id: "billing-operations",
            title: "Subscription Audits",
            content: [
              "Track subscription renewal dates and check payment logs for overdue accounts.",
              "Print and export PDF copies of monthly subscription receipts.",
              "Manually enter bank transfer settlements or check payments."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "management-backend",
    name: "Management Backend",
    articles: [
      {
        id: "analytics-dashboard",
        name: "Analytics Home",
        path: "/client/:orgId/dashboard",
        breadcrumbs: ["Management Backend", "Analytics Home"],
        description: "Overview of your restaurant's daily sales, net revenues, active employees, and open issues.",
        screenshot: "/src/assets/screenshots/admin_dashboard.png",
        sections: [
          {
            id: "understanding-dashboard-metrics",
            title: "Key Management Metrics",
            content: [
              "The Analytics Home helps you monitor restaurant operations in real time:",
              "Net Sales: Today's gross receipts minus customer discounts and taxes.",
              "AOV (Average Order Value): Average amount spent per transaction. Higher values indicate successful upselling.",
              "Dine-in vs Takeaway: Compares floor sales to pickup orders to optimize staffing levels.",
              "Roster Count: Total clocked-in employees. Flags late check-ins on the dashboard."
            ]
          }
        ]
      },
      {
        id: "kanban-task-coordinator",
        name: "Kanban Task Board",
        path: "/client/:orgId/task",
        breadcrumbs: ["Management Backend", "Task Coordinator"],
        description: "Assign and track cleaning schedules, safety checks, and end-of-day operations.",
        screenshot: "/src/assets/screenshots/admin_tasks.png",
        sections: [
          {
            id: "task-board-operations",
            title: "Managing Tasks with Kanban",
            content: [
              "Use the Kanban Task Board to coordinate duties across your staff:",
              "Add tasks with detailed descriptions, target departments (e.g. Kitchen, Cleaning), and priority tags.",
              "Drag-and-drop task cards between Pending, In-Progress, and Completed columns.",
              "To verify completions, employees can attach photos directly to cards (e.g. cleaned prep table)."
            ],
            callout: {
              type: "tip",
              title: "Tip",
              content: "Managers can write direct feedback comments on task cards to request re-cleans or clarify tasks."
            }
          }
        ]
      },
      {
        id: "admin-create-task",
        name: "Create Task",
        path: "/client/:orgId/task/new",
        breadcrumbs: ["Management Backend", "Create Task"],
        description: "Form used by managers to assign a specific task to individual employees or departments.",
        screenshot: "/src/assets/screenshots/admin_tasks.png",
        sections: [
          {
            id: "task-form-details",
            title: "Task Form Inputs",
            content: [
              "Title: Actionable name for the task (e.g. Clean Pizza Oven).",
              "Detailed Instructions: Clear instructions on how to complete the task.",
              "Assign To: Select an employee from the dropdown list.",
              "Priority Level: High, Medium, or Low.",
              "Deadline: Set the target completion date and time."
            ]
          }
        ]
      },
      {
        id: "issues-raised-log",
        name: "Issues Raised Log",
        path: "/client/:orgId/issue",
        breadcrumbs: ["Management Backend", "Issues Raised"],
        description: "Centralized list of staff-reported problems (e.g. broken equipment, ingredient shortages, system errors).",
        sections: [
          {
            id: "issues-log",
            title: "Resolving Staff Issues",
            content: [
              "Category: Infrastructure, Kitchen, POS, or HRM.",
              "Urgency: Critical (e.g. freezer breakdown) or Normal.",
              "Resolution Steps: Input manager feedback and click 'Mark Resolved' to archive the issue."
            ]
          }
        ]
      },
      {
        id: "manager-approvals",
        name: "Manager Approvals",
        path: "/client/:orgId/request",
        breadcrumbs: ["Management Backend", "Approvals Inbox"],
        description: "Inbox of staff requests requiring manager verification (e.g. shift swaps, discount overrides, expense claims).",
        sections: [
          {
            id: "approvals-inbox",
            title: "Audit & Authorization",
            content: [
              "Review requests for shift swaps. The app automatically checks if the replacement employee is available and trained.",
              "Audit discount overrides requested at POS registers. Check the cashier ID and cart value before approving.",
              "Review expense claims with attached receipt photos."
            ]
          }
        ]
      },
      {
        id: "raw-materials-inventory",
        name: "Raw Materials Catalog",
        path: "/client/:orgId/inventory",
        breadcrumbs: ["Management Backend", "Inventory Manager"],
        description: "Track inventory, safety limits, unit costs, and storage locations.",
        sections: [
          {
            id: "tracking-ingredients",
            title: "Safety Stocks & Ingredient Shortages",
            content: [
              "The Raw Materials Inventory catalog helps you monitor stock levels and prevent menu shortages during busy hours:",
              "Safety Stock Level: Specify the minimum safety threshold (e.g. 10kg) for each ingredient.",
              "Low Stock Alerts: When stock levels fall below the safety threshold, items are highlighted in orange.",
              "Quick Adjustments: Log stock adjustments due to kitchen waste, damage, or theft."
            ],
            callout: {
              type: "tip",
              title: "Prevention Tip",
              content: "Set your safety stock levels to cover at least two days of peak sales. This provides enough lead time for supplier deliveries."
            }
          }
        ]
      },
      {
        id: "supplier-database",
        name: "Supplier Database",
        path: "/client/:orgId/suppliers",
        breadcrumbs: ["Management Backend", "Supplier Database"],
        description: "Contact list and order details of verified ingredient vendors.",
        sections: [
          {
            id: "supplier-management",
            title: "Vendor Records",
            content: [
              "Store supplier names, phone numbers, emails, and physical addresses.",
              "Link suppliers to specific ingredient categories (e.g. produce, dairy, dry goods) to filter reorders.",
              "Track supplier delivery reliability, lead times, and pricing histories."
            ]
          }
        ]
      },
      {
        id: "purchase-orders-log",
        name: "Purchase Orders Log",
        path: "/client/:orgId/purchase-orders",
        breadcrumbs: ["Management Backend", "Purchase Orders"],
        description: "Draft, approve, and send raw material orders to suppliers.",
        sections: [
          {
            id: "po-workflows",
            title: "Creating & Receiving POs",
            content: [
              "Generate PO: Build purchase orders automatically based on low-stock alerts.",
              "Export PDF: Print or email purchase orders directly to vendors.",
              "Receive PO: Log the delivery and quantities. The system updates stock levels and average cost prices automatically."
            ]
          }
        ]
      },
      {
        id: "employee-management",
        name: "Employee Directory & GPS Logs",
        path: "/client/:orgId/employees",
        breadcrumbs: ["Management Backend", "Staff Directory"],
        description: "Add new employees, configure custom access roles, and track geofenced shift registers.",
        screenshot: "/src/assets/screenshots/admin_employees.png",
        sections: [
          {
            id: "employee-onboarding",
            title: "Onboarding New Employees",
            content: [
              "Onboard new employees and set up access credentials in the Employee Directory:",
              "Fill in full name, job title, and phone number.",
              "Assign an access role (e.g. Waiter, Manager) to set their permissions.",
              "Input their monthly base salary. This integrates with attendance registers to calculate monthly pay sheets automatically."
            ]
          },
          {
            id: "gps-attendance-checks",
            title: "GPS Geofenced Attendance",
            content: [
              "The attendance register uses geofencing to ensure employees are physically present when checking in:",
              "The app tracks the device's GPS coordinates upon clock-in and checks them against your restaurant coordinates.",
              "If an employee attempts to check in outside the geofence, the system flags the log in orange for manager review."
            ],
            callout: {
              type: "note",
              title: "Anti-Fraud Measure",
              content: "If geofence checks fail, the employee can still submit their check-in, but it requires manager approval in the dashboard to unlock payroll hours."
            }
          }
        ]
      },
      {
        id: "shift-scheduler",
        name: "Shift Scheduler",
        path: "/client/:orgId/shift-scheduler",
        breadcrumbs: ["Management Backend", "Shift Scheduler"],
        description: "Weekly scheduler with drag-and-drop slots to arrange waiter and chef shifts.",
        sections: [
          {
            id: "shift-planning",
            title: "Roster Management",
            content: [
              "Roster Grid: Shows days of the week and shift slots (Morning, Evening, Night).",
              "Drag-and-Drop: Drag employees from the staff panel into shifts.",
              "Conflict Check: Displays alerts if an employee is scheduled twice, exceeds daily hour limits, or conflicts with approved leave."
            ]
          }
        ]
      },
      {
        id: "voucher-settings",
        name: "Voucher Settings",
        path: "/client/:orgId/voucher",
        breadcrumbs: ["Management Backend", "Voucher Settings"],
        description: "Manage employee rewards, performance vouchers, and incentive codes.",
        sections: [
          {
            id: "vouchers-ops",
            title: "Employee Incentives",
            content: [
              "Create and issue performance vouchers to reward top staff.",
              "Voucher codes can be redeemed for bonuses or gift cards.",
              "Track redemption history to audit payout totals."
            ]
          }
        ]
      },
      {
        id: "coupon-configurations",
        name: "Coupon Configurations",
        path: "/client/:orgId/coupons",
        breadcrumbs: ["Management Backend", "Coupon Config"],
        description: "Create customer discount codes, seasonal offers, and cash register promo campaigns.",
        sections: [
          {
            id: "coupon-campaigns",
            title: "Discounts & Promos",
            content: [
              "Select discount type: Percentage (e.g. 15% off) or Fixed Amount (e.g. $10 off).",
              "Set campaign rules: Define starting/ending dates, minimum order values, and usage limits per customer.",
              "Active Toggle: Turn discount codes on or off instantly."
            ]
          }
        ]
      },
      {
        id: "sop-list",
        name: "SOP List",
        path: "/client/:orgId/sop",
        breadcrumbs: ["Management Backend", "SOP List"],
        description: "Catalog of restaurant Standard Operating Procedures covering hygiene, kitchen safety, and service rules.",
        sections: [
          {
            id: "sops-oversight",
            title: "Operational Compliance",
            content: [
              "Organize procedures into categories (e.g. Kitchen Safety, Hygiene, Customer Service).",
              "Read Receipts: Track which employees have reviewed and acknowledged new SOP updates.",
              "Embed PDF manuals or video links for training."
            ]
          }
        ]
      },
      {
        id: "create-sop",
        name: "Create SOP",
        path: "/client/:orgId/sop/new",
        breadcrumbs: ["Management Backend", "Create SOP"],
        description: "Form to draft new operating guidelines or hygiene checklists.",
        sections: [
          {
            id: "sop-fields",
            title: "SOP Form Fields",
            content: [
              "Title: Clear title for the procedure (e.g. End-of-Day Cleaning).",
              "Department: Select target department (Kitchen, Waiter, Delivery).",
              "Requires Read Acknowledgment: Enable to prompt staff for verification."
            ]
          }
        ]
      },
      {
        id: "salary-management",
        name: "Salary & Payroll",
        path: "/client/:orgId/salary-management",
        breadcrumbs: ["Management Backend", "Salary Management"],
        description: "Track base salary, calculate overtime multipliers, and manage payroll cycles.",
        sections: [
          {
            id: "payroll-processing",
            title: "Payroll Calculations",
            content: [
              "Automate payroll calculations using employee attendance registers.",
              "Adjust totals: Add performance bonuses or deduct salary advances.",
              "Mark payroll paid and generate downloadable PDF payslips for staff."
            ]
          }
        ]
      },
      {
        id: "audit-logs",
        name: "Audit Logs",
        path: "/client/:orgId/logs",
        breadcrumbs: ["Management Backend", "Audit Logs"],
        description: "Detailed security logs showing manager changes and critical actions.",
        sections: [
          {
            id: "audit-trail",
            title: "Security Auditing",
            content: [
              "Log every setting change, employee deactivation, and discount override.",
              "Track timestamps, IP addresses, and user IDs for all actions.",
              "Export CSV logs to audit data offline."
            ]
          }
        ]
      },
      {
        id: "support-desk",
        name: "Support Desk",
        path: "/client/:orgId/live-support",
        breadcrumbs: ["Management Backend", "Support Desk"],
        description: "Direct chat line to get assistance from OutletOps operators.",
        sections: [
          {
            id: "client-support",
            title: "Support Tickets",
            content: [
              "Open help requests and submit logs or screenshots to report platform issues.",
              "Real-time notifications alert you when support agents reply to open tickets."
            ]
          }
        ]
      },
      {
        id: "my-wallet",
        name: "My Wallet",
        path: "/client/:orgId/wallet",
        breadcrumbs: ["Management Backend", "My Wallet"],
        description: "Personal payment logs showing paid salaries, vouchers, and pending bonuses.",
        sections: [
          {
            id: "wallet-ledger",
            title: "Staff Pay Ledger",
            content: [
              "Allows employees to view salary logs and bonuses in the app.",
              "Redeem Vouchers: Submit performance voucher codes directly to cash balances."
            ]
          }
        ]
      },
      {
        id: "integrations-desk",
        name: "Integrations Desk",
        path: "/client/:orgId/integrations",
        breadcrumbs: ["Management Backend", "Integrations"],
        description: "Configure third-party aggregator connections (e.g. Swiggy, Zomato, SMS gateways).",
        sections: [
          {
            id: "integrations-setup",
            title: "Aggregator Configuration",
            content: [
              "Connect food aggregator accounts (Zomato/Swiggy) using API keys.",
              "Sync menus: Pushing menu updates instantly updates pricing on aggregator listings.",
              "Auto-Routing: Automatically route aggregator orders to the POS floor dashboard."
            ]
          }
        ]
      },
      {
        id: "role-permissions-config",
        name: "Role & Permissions Config",
        path: "/client/:orgId/roles",
        breadcrumbs: ["Management Backend", "Role Configurations"],
        description: "Fine-tune employee accessibility limits and custom permissions.",
        sections: [
          {
            id: "permissions-tuning",
            title: "Staff Access Permissions",
            content: [
              "Tick page access check-boxes to show or hide views in the employee app.",
              "Configure POS actions (e.g. restrict waiters from printing bills before final review).",
              "Create custom roles tailored to your staff."
            ]
          }
        ]
      },
      {
        id: "admin-settings",
        name: "General Settings",
        path: "/client/:orgId/settings",
        roles: ["admin"],
        moduleKey: "MAIN",
        breadcrumbs: ["Management Backend", "General Settings"],
        description: "Primary setup screen for tax rates, brand details, and receipt printing layouts.",
        screenshot: "/src/assets/screenshots/admin_settings.png",
        sections: [
          {
            id: "general-configs",
            title: "General Settings Setup",
            content: [
              "Receipt brand name: Legal name printed on bills (e.g. Spicy Route Kitchen).",
              "Address: Physical location printed on customer bills.",
              "GSTIN number: Tax registration number printed on receipts.",
              "GST Rate: Default tax percentage calculated on orders (e.g. 5, 18)."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "pos-operations",
    name: "POS Operations",
    articles: [
      {
        id: "pos-dashboard",
        name: "POS Dashboard",
        path: "/pos/:orgId/dashboard",
        breadcrumbs: ["POS Operations", "POS Dashboard"],
        description: "Cashier sales logs and live order status overview.",
        screenshot: "/src/assets/screenshots/pos_dashboard.png",
        sections: [
          {
            id: "pos-daily-sales",
            title: "Register Tracking",
            content: [
              "Track register sales by payment type (Cash, Card, UPI) in real time.",
              "Monitor order progress: Count orders under Preparing, Ready, or Completed.",
              "Record starting drawer float amounts at shift start."
            ]
          }
        ]
      },
      {
        id: "floor-manager-waiter",
        name: "Table Floor Manager",
        path: "/pos/:orgId/waiter",
        breadcrumbs: ["POS Operations", "Table Floor Manager"],
        description: "Visual floor map for waitstaff to check table occupancy, assign waiters, and process orders.",
        screenshot: "/src/assets/screenshots/pos_waiter.png",
        sections: [
          {
            id: "floor-plan-overview",
            title: "Monitoring Your Floor Layout",
            content: [
              "The Table Floor Manager displays a live map of your restaurant's dining areas:",
              "Green (Vacant): Ready to seat new customers. Clicking it opens the Order Terminal to start an order.",
              "Orange (Active Order): The table has an active order being prepared or served. Shows elapsed dining duration and assigned waiter.",
              "Red (Bill Printed): The check has been printed. The cashier is processing payment before clearing the table."
            ]
          }
        ]
      },
      {
        id: "touch-order-terminal",
        name: "Touch Order Terminal",
        path: "/pos/:orgId/order/:tableId",
        breadcrumbs: ["POS Operations", "Order Terminal"],
        description: "High-speed menu panel for waiters to place orders, add modifiers, and print KOT tickets.",
        sections: [
          {
            id: "fast-order-placement",
            title: "Placing Orders & Adding Modifiers",
            content: [
              "The Touch Order Terminal is optimized for rapid input during busy hours:",
              "Categories Sidebar: Tap categories (e.g. Drinks, Pizzas) to filter the menu grid instantly.",
              "Customizers & Modifiers: Selecting customized items opens the Modifier Dialog. Waiters can add toppings (e.g. extra cheese) or specify prep notes (e.g. 'no onions', 'medium rare').",
              "Send KOT: Tap 'Send KOT' to print order tickets at kitchen printers and update the kitchen display screens (KDS) immediately."
            ],
            callout: {
              type: "warning",
              title: "Kitchen Routing",
              content: "Double-check modifier requests before tapping 'Send KOT'. Once sent, KOT modifications must be edited manually in the kitchen."
            }
          }
        ]
      },
      {
        id: "kds-kitchen-display",
        name: "Kitchen Display (KDS)",
        path: "/pos/:orgId/kitchen",
        breadcrumbs: ["POS Operations", "KDS Screen"],
        description: "Monitors active orders in the kitchen. Helps chefs track preparation times and mark dishes ready.",
        screenshot: "/src/assets/screenshots/pos_kitchen.png",
        sections: [
          {
            id: "kds-operations",
            title: "Coordinating Cooking Tasks",
            content: [
              "The Kitchen Display Screen (KDS) replaces paper tickets with interactive displays:",
              "Preparation Timers: Displays active KOT cards sorted by order time. Timers turn red when target preparation times are exceeded.",
              "Item Progress: Chefs can check off individual items as they are prepared (notifying waitstaff to pick them up).",
              "Archive KOT: Tapping 'Done' on a KOT card archives it once all dishes are ready."
            ],
            callout: {
              type: "note",
              title: "Order Recall",
              content: "If a card is archived by mistake, chefs can tap 'Recall' to restore the KOT card back to the screen."
            }
          }
        ]
      },
      {
        id: "table-layout-manager",
        name: "Table Layout Manager",
        path: "/pos/:orgId/tables",
        breadcrumbs: ["POS Operations", "Table Layout Manager"],
        description: "Edit restaurant table coordinates, seating capacities, and sections.",
        screenshot: "/src/assets/screenshots/pos_tables.png",
        sections: [
          {
            id: "tables-layout-ops",
            title: "Editing Seating Maps",
            content: [
              "Create and label floor sections (AC Section, Outdoor, Rooftop) to match physical layouts.",
              "Add tables, set seating capacity limits, and configure coordinates.",
              "Generate table QR codes for digital ordering."
            ]
          }
        ]
      },
      {
        id: "menu-catalog-manager",
        name: "Menu Catalog Manager",
        path: "/pos/:orgId/menu",
        breadcrumbs: ["POS Operations", "Menu Catalog"],
        description: "Quick-access editor to adjust pricing and toggle menu availability.",
        screenshot: "/src/assets/screenshots/pos_menu.png",
        sections: [
          {
            id: "menu-ops",
            title: "Managing Menu Items",
            content: [
              "Temporarily toggle items 'Out of Stock' to prevent waitstaff from placing unavailable orders.",
              "Modify prices instantly to run quick register promotions.",
              "Mark dishes vegetarian or non-vegetarian."
            ]
          }
        ]
      },
      {
        id: "menu-engineering-matrix",
        name: "Menu Engineering Matrix",
        path: "/pos/:orgId/menu-engineering",
        breadcrumbs: ["POS Operations", "Menu Engineering"],
        description: "Analyze menu performance and profitability using our automated BCG Matrix report.",
        sections: [
          {
            id: "matrix-classifications",
            title: "Understanding Menu Classifications",
            content: [
              "The Menu Engineering Matrix automatically classifies your dishes into four categories based on popularity and margins:",
              "Stars: High profitability and high popularity. Keep these items consistent and feature them prominently.",
              "Plowhorses: Low profitability but high popularity. Consider increasing prices slightly or adjusting ingredient portions to improve margins.",
              "Puzzles: High profitability but low popularity. Promote these items through staff suggestions or menu design changes.",
              "Dogs: Low profitability and low popularity. Consider replacing these dishes or tweaking recipes."
            ]
          }
        ]
      },
      {
        id: "delivery-hub",
        name: "Delivery Hub",
        path: "/pos/:orgId/delivery",
        breadcrumbs: ["POS Operations", "Delivery Hub"],
        description: "Manage takeouts, online orders, and delivery driver assignments.",
        sections: [
          {
            id: "delivery-ops",
            title: "Online Order Coordination",
            content: [
              "Monitor active delivery orders from Zomato, Swiggy, and direct calls.",
              "Assign delivery riders and track delivery times.",
              "Integration: Sync order statuses back to aggregators automatically."
            ]
          }
        ]
      },
      {
        id: "petty-cash-logger",
        name: "Petty Cash Logger",
        path: "/pos/:orgId/expenses",
        breadcrumbs: ["POS Operations", "Petty Cash"],
        description: "Log daily register expenses directly from cash drawers.",
        sections: [
          {
            id: "expenses-ops",
            title: "Cash Drawer Expenses",
            content: [
              "Log daily petty cash payouts (e.g. vegetable purchases, gas, cleaning supplies).",
              "Track amount spent and select a category.",
              "The system deducts these totals automatically during day-end reconciliation."
            ]
          }
        ]
      },
      {
        id: "variance-auditing-report",
        name: "Variance Auditing Report",
        path: "/pos/:orgId/reports/variance",
        breadcrumbs: ["POS Operations", "Variance Auditing"],
        description: "Detailed report comparing theoretical ingredient usage against actual physical audits to identify kitchen waste.",
        sections: [
          {
            id: "variance-audit-calculations",
            title: "Ingredient Shrinkage & Loss Audits",
            content: [
              "The Variance Auditing Report calculates discrepancies between expected usage and actual physical inventory counted in the kitchen. It is an essential tool for managers to track waste, portion sizes, or theft:",
              "1. Theoretical Consumption: Calculated using dish recipes and sales records (e.g. if 100 pizzas were sold and each recipe uses 100g cheese, you should have consumed 10kg cheese).",
              "2. Actual Consumption: Calculated using opening/closing physical stock counts and purchases during the period: `Actual = Opening Stock + New Purchases - Closing Stock`.",
              "3. Variance Quantity: The difference between theoretical and actual consumption (`Variance = Theoretical - Actual`). A negative variance indicates ingredient loss.",
              "4. Variance Cost: The financial cost of variance calculated using last unit purchase prices. This helps managers prioritize high-cost ingredient issues (e.g. beef/cheese shrinkage)."
            ],
            callout: {
              type: "warning",
              title: "Inventory Control",
              content: "A variance of over 3% on high-cost ingredients indicates kitchen waste or portion control issues that require immediate investigation."
            }
          }
        ]
      },
      {
        id: "day-end-reconciliation",
        name: "Day-End Cash Audit",
        path: "/pos/:orgId/reports/day-end",
        breadcrumbs: ["POS Operations", "Day-End Reconciliation"],
        description: "Reconcile register cash drawers, record UPI settlement totals, and close out daily registers.",
        sections: [
          {
            id: "drawer-audit-steps",
            title: "Shift Closing Audit Process",
            content: [
              "Cashiers and managers complete the Day-End Cash Audit at the end of each business day to detect discrepancy and verify drawer totals:",
              "Count the physical cash in the register drawer and input it in the Physical Cash field.",
              "Check your UPI merchant reports and input verified settlement totals.",
              "The system calculates discrepancies between physical counts and system-recorded sales.",
              "If a discrepancy is detected, you must provide a detailed comment before closing the register."
            ],
            callout: {
              type: "warning",
              title: "Audit Discrepancies",
              content: "Recurring discrepancies indicate register leakage or cashier mistakes. Audit reports are emailed directly to the business owner upon register close."
            }
          }
        ]
      },
      {
        id: "feedback-dashboard",
        name: "Feedback Dashboard",
        path: "/pos/:orgId/feedback",
        breadcrumbs: ["POS Operations", "Feedback Dashboard"],
        description: "Monitor customer satisfaction metrics and feedback reviews.",
        sections: [
          {
            id: "feedback-ops",
            title: "Customer Reviews",
            content: [
              "View customer satisfaction ratings and feedback entries.",
              "Analyze review trends to identify service issues or menu improvements."
            ]
          }
        ]
      }
    ]
  }
];

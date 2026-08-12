import type { CategoryGroup } from '../docsData';

export const management: CategoryGroup = {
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "understanding-dashboard-metrics",
          title: "Key Management Metrics",
          content: [
            "The Analytics Home dashboard aggregates critical indicators across your outlet operations, updating in real time as registers process sales and kitchen staff fulfill orders:",
            "• Net Sales: Total gross receipts minus applied discount vouchers and sales taxes. Represents true income.",
            "• Average Order Value (AOV): Calculated as `Net Sales / Order Count`. A vital sales metric to track employee upselling effectiveness.",
            "• Dine-in vs Takeaway: Break-down of sales channels. Helps managers optimize front-of-house vs packaging supplies.",
            "• Live Roster Count: Currently clocked-in staff, flagging late arrivals against the scheduled roster."
          ]
        },
        {
          id: "analytics-drilldown",
          title: "Visual Graphs & Time Ranges",
          content: [
            "Managers can toggle timelines (Today, Yesterday, Last 7 Days, Month-to-date) to view trends. Comparison indicators calculate percentage changes against the previous period, allowing rapid performance audits."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter"],
      sections: [
        {
          id: "task-board-operations",
          title: "Managing Tasks with Kanban",
          content: [
            "Coordinate operational checklists across kitchen, bar, and dining departments using an interactive board:",
            "• Task Cards: Cards display title, description, priority (High, Medium, Low), and assigned staff.",
            "• Drag-and-Drop Columns: Move tasks from Pending to In-Progress, and then Completed as work progresses.",
            "• Verification Photos: Employees can capture and attach pictures directly from the mobile app (e.g., pizza oven clean status) to verify completion."
          ],
          callout: {
            type: "tip",
            title: "Quality Control",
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "task-form-details",
          title: "Task Form Inputs",
          content: [
            "Quickly delegate duties to your team by filling out the Task form:",
            "• Title: Concise task name (e.g. End-of-Day Sanitization).",
            "• Detailed Instructions: Step-by-step description of required procedures.",
            "• Target Assignee: Assign to a specific employee or broadcast to a whole department.",
            "• Priority & Deadline: Set due dates and critical urgency tags."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "issues-log",
          title: "Resolving Staff Issues",
          content: [
            "When floor employees report issues via their POS registers or apps, they accumulate here:",
            "• Issue Classification: Categories include Infrastructure (e.g. leaking sink), Kitchen, POS, or HRM.",
            "• Urgency Levels: Critical issues (e.g. freezer breakdown) trigger immediate dashboard warnings.",
            "• Resolution Tracker: Add comment updates, log repairs, and archive tickets once resolved."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "approvals-inbox",
          title: "Audit & Authorization",
          content: [
            "Review staff requests needing override permissions:",
            "• Shift Swaps: Check swap details; the system flags if the replacement employee exceeds maximum weekly hours or lacks the required role level.",
            "• POS Register Discounts: Audit cashiers applying discounts above allowed bounds.",
            "• Expense Reimbursements: Review scanned receipts uploaded by team members."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "tracking-ingredients",
          title: "Safety Stocks & Ingredient Shortages",
          content: [
            "The Raw Materials Inventory catalog helps you monitor stock levels and prevent menu shortages during busy hours:",
            "• Safety Stock Level: Specify the minimum safety threshold (e.g. 10kg) for each ingredient.",
            "• Low Stock Alerts: When stock levels fall below the safety threshold, items are highlighted in orange.",
            "• Quick Adjustments: Log stock adjustments due to kitchen waste, damage, or theft."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "employee-onboarding",
          title: "Onboarding New Employees",
          content: [
            "Onboard new employees and set up access credentials in the Employee Directory:",
            "• Fill in full name, job title, and phone number.",
            "• Assign an access role (e.g. Waiter, Manager) to set their permissions.",
            "• Input their monthly base salary. This integrates with attendance registers to calculate monthly pay sheets automatically."
          ]
        },
        {
          id: "gps-attendance-checks",
          title: "GPS Geofenced Attendance",
          content: [
            "The attendance register uses geofencing to ensure employees are physically present when checking in:",
            "• The app tracks the device's GPS coordinates upon clock-in and checks them against your restaurant coordinates.",
            "• If an employee attempts to check in outside the geofence, the system flags the log in orange for manager review."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "shift-planning",
          title: "Roster Management",
          content: [
            "Manage your staffing levels dynamically week-by-week:",
            "• Roster Grid: Weekly calendar showing scheduled morning, evening, and closing shifts.",
            "• Drag-and-Drop: Drag employee profile badges into shift slots.",
            "• Smart Checks: Warns if an employee is double-scheduled, scheduled on an approved leave day, or exceeds maximum hourly limits."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "vouchers-ops",
          title: "Employee Incentives",
          content: [
            "Motivate staff by issuing performance codes redeemable for cash payouts or gift items. Track code lifecycle logs to prevent duplicate payouts."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "coupon-campaigns",
          title: "Discounts & Promos",
          content: [
            "Configure marketing campaigns to incentivize customer traffic:",
            "• Discount Calculation: Set flat cash discounts or percentage cuts.",
            "• Safety Boundaries: Enforce minimum ticket sizes, limits per customer, and start/expiry schedules.",
            "• Active Flag: Disable campaign codes immediately if profit margins dip."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter"],
      sections: [
        {
          id: "sops-oversight",
          title: "Operational Compliance",
          content: [
            "Access standard instructions categorized by department (Kitchen Safety, Table Service, Closing Duties). Monitor employee 'read receipts' to ensure regulatory compliance and brand standard training."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "sop-fields",
          title: "SOP Form Fields",
          content: [
            "Draft procedure documents with attachments, target roles (e.g. Chefs only), and mandatory read acknowledgments."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "payroll-processing",
          title: "Payroll Calculations",
          content: [
            "Synthesize attendance logs, base hourly wages, and overtime constants into clean monthly payouts. Add bonuses, track advance payments, and generate PDF payslips."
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
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "audit-trail",
          title: "Security Auditing",
          content: [
            "Review transaction trails logs containing user IDs, timestamps, and IP addresses. Tracks settings changes, overrides, menu updates, and password updates."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "client-support",
          title: "Support Tickets",
          content: [
            "Log tickets detailing platform errors. Attach log links or screenshots, and chat with help desk operators in real time."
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
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter", "Cashier"],
      sections: [
        {
          id: "wallet-ledger",
          title: "Staff Pay Ledger",
          content: [
            "Allows employees to audit their monthly payroll checks, claim voucher balances, and track approved bonuses."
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
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "integrations-setup",
          title: "Aggregator Configuration",
          content: [
            "Sync your menus to food aggregators (Zomato/Swiggy) through direct API integrations. Update pricing and items instantly and auto-route orders to your POS display."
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
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "permissions-tuning",
          title: "Staff Access Permissions",
          content: [
            "Build unique roles (e.g. Bar Manager) with precise page access flags. Lock or unlock functions like print receipt and register adjustments."
          ]
        }
      ]
    },
    {
      id: "admin-settings",
      name: "General Settings",
      path: "/client/:orgId/settings",
      roles: ["Admin"],
      moduleKey: "MAIN",
      breadcrumbs: ["Management Backend", "General Settings"],
      description: "Primary setup screen for tax rates, brand details, and receipt printing layouts.",
      screenshot: "/src/assets/screenshots/admin_settings.png",
      sections: [
        {
          id: "general-configs",
          title: "General Settings Setup",
          content: [
            "Configure critical outlet variables printed on legal bills:",
            "• Legal Name: Brand title printed on headers.",
            "• Address details: Physical address lines.",
            "• GSTIN / Tax Code: Government business registration identifier.",
            "• Tax Rate: Set active GST/VAT percentage targets."
          ]
        }
      ]
    }
  ]
};

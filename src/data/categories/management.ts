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
      description: "Overview of your restaurant's daily sales, net revenues, active employees, and open operational issues.",
      screenshot: "/src/assets/screenshots/admin_dashboard.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "understanding-dashboard-metrics",
          title: "Key Management Metrics",
          content: [
            "The Analytics Home dashboard aggregates critical operational indicators across your outlet:",
            "• Sales Overview: Total gross sales, order count, and payment method summaries.",
            "• Active Tasks & Issues: Live status of pending staff tasks and raised equipment/kitchen issues.",
            "• Roster Status: Summary of currently clocked-in staff vs scheduled shifts."
          ]
        }
      ]
    },
    {
      id: "multi-outlet-switcher",
      name: "Multi-Outlet Org Switcher",
      path: "/client/:orgId",
      breadcrumbs: ["Management Backend", "Org Switcher"],
      description: "Seamlessly switch between multiple owned restaurant outlets from a single admin login.",
      screenshot: "/src/assets/screenshots/admin_org_switcher.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "org-switcher-ops",
          title: "Switching Outlets Without Re-Logging In",
          content: [
            "For restaurant owners who manage multiple outlets (e.g. multi-brand owners or chain franchisees), OutletOps provides a unified Organization Switcher in the top header:",
            "• One-Click Context Switch: Selecting a different outlet instantly switches your active context, loading that outlet's permissions, inventory, staff, and sales data without requiring logout.",
            "• OrgMembership Architecture: Powered by `OrgMembership` relations. An admin user can belong to 4 or 6 different restaurant organizations while maintaining strict tenant isolation."
          ]
        }
      ]
    },
    {
      id: "roles-permissions-comparison",
      name: "Roles & Permissions Model",
      path: "/client/:orgId/roles",
      breadcrumbs: ["Management Backend", "Roles & Permissions"],
      description: "Explainer comparing full Admin access against restricted Employee views.",
      screenshot: "/src/assets/screenshots/employee_sidebar_restricted.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter"],
      sections: [
        {
          id: "rbac-architecture",
          title: "Admin vs. Employee Sidebar Comparison",
          content: [
            "OutletOps enforces strict Role-Based Access Control (RBAC) across both web and mobile clients:",
            "• Admin View: Org Admins see the complete sidebar containing all enabled management modules (Employees, Salary, Settings, Gateways, Logs, Inventory).",
            "• Restricted Employee View: When a staff member (e.g. Waiter or Chef) logs in, `getEffectiveAccess()` evaluates their specific role permissions and hides unauthorized modules.",
            "• Security Enforcement: Access control is enforced on the server-side — attempting direct URL navigation to a restricted page (e.g. `/salary-management`) returns a 403 Forbidden error."
          ],
          callout: {
            type: "important",
            title: "Superadmin Exemption vs Admin Scope",
            content: "Platform Superadmin is the only role unconditionally exempt from per-org feature toggles. An org's own Admin MUST respect the feature toggles configured for their organization by the superadmin."
          }
        }
      ]
    },
    {
      id: "kanban-task-coordinator",
      name: "Kanban Task Board",
      path: "/client/:orgId/task",
      breadcrumbs: ["Management Backend", "Task Coordinator"],
      description: "Assign and track cleaning schedules, safety checks, and operational duties.",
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
            "• Verification Photos: Staff can upload up to 3 completion photos to prove work quality."
          ]
        }
      ]
    },
    {
      id: "ai-task-review-placeholder",
      name: "AI Task Completion Review",
      path: "/client/:orgId/ai-review",
      breadcrumbs: ["Management Backend", "AI Task Review"],
      description: "Automated vision verification of employee task completion photos powered by Gemini API.",
      screenshot: "/src/assets/screenshots/admin_ai_review.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "ai-review-status",
          title: "Automated Photo Verification (Feature Status)",
          content: [
            "The AI Task Completion Review system analyzes employee task submission photos using the Gemini API (with Ollama local fallback):",
            "• Backend Status: Backend API controllers and Gemini vision verification are fully built, tested, and functional.",
            "• Frontend Status: The web interface is currently marked as 'Coming Soon' / in-progress on the main dashboard, while full photo submissions and AI verification run actively through the native mobile app."
          ],
          callout: {
            type: "note",
            title: "Development Status",
            content: "AI Task Review runs live on the mobile app. The web frontend placeholder page will be replaced with a full review queue UI in the upcoming release."
          }
        }
      ]
    },
    {
      id: "issues-raised-log",
      name: "Issues Raised Log",
      path: "/client/:orgId/issue",
      breadcrumbs: ["Management Backend", "Issues Raised"],
      description: "Centralized log of staff-reported problems (equipment failures, ingredient shortages, maintenance).",
      screenshot: "/src/assets/screenshots/admin_issues.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "issues-log",
          title: "Resolving Staff Issues",
          content: [
            "Floor employees report operational problems directly from their devices:",
            "• Classification: Issues tagged by category (Kitchen, POS, Infrastructure, Hygiene).",
            "• Org Scoping: Every issue query is strictly scoped to the requesting user's organization."
          ]
        }
      ]
    },
    {
      id: "manager-approvals",
      name: "Manager Approvals",
      path: "/client/:orgId/request",
      breadcrumbs: ["Management Backend", "Approvals Inbox"],
      description: "Inbox of staff requests requiring manager verification (leave applications, shift swaps, advances).",
      screenshot: "/src/assets/screenshots/admin_requests.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "approvals-inbox",
          title: "Audit & Authorization",
          content: [
            "Review employee requests needing manager authorization:",
            "• Leave Applications: Review dates, reasons, and approve or reject with manager comments.",
            "• Shift Swaps & Advance Requests: Audit requests before payroll locking."
          ]
        }
      ]
    },
    {
      id: "raw-materials-inventory",
      name: "Raw Materials Catalog",
      path: "/client/:orgId/inventory",
      breadcrumbs: ["Management Backend", "Inventory Manager"],
      description: "Track ingredient inventory, safety thresholds, unit costs, and low stock warnings.",
      screenshot: "/src/assets/screenshots/admin_inventory.png",
      moduleKey: "INVENTORY",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "tracking-ingredients",
          title: "Safety Stocks & Ingredient Shortages",
          content: [
            "The Raw Materials Inventory catalog tracks ingredient stock levels to prevent kitchen shortages:",
            "• Module Gating: This feature belongs specifically to the `INVENTORY` module toggle (separate from `MAIN`). If a superadmin turns off Inventory for an org, this screen and its sub-pages are withheld.",
            "• Low Stock Alerts: Highlight items crossing below safety thresholds.",
            "• Stock Deductions: Automatic consumption tracking based on recipe mappings when POS orders complete."
          ]
        }
      ]
    },
    {
      id: "supplier-database",
      name: "Supplier Database",
      path: "/client/:orgId/suppliers",
      breadcrumbs: ["Management Backend", "Supplier Database"],
      description: "Contact catalog and vendor details for raw material procurement.",
      screenshot: "/src/assets/screenshots/admin_suppliers.png",
      moduleKey: "INVENTORY",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "supplier-management",
          title: "Vendor Records",
          content: [
            "Maintain vendor contact names, GST numbers, phone numbers, and addresses linked to ingredient categories."
          ]
        }
      ]
    },
    {
      id: "purchase-orders-log",
      name: "Purchase Orders Log",
      path: "/client/:orgId/purchase-orders",
      breadcrumbs: ["Management Backend", "Purchase Orders"],
      description: "Draft, approve, and issue purchase orders to suppliers for ingredient replenishment.",
      screenshot: "/src/assets/screenshots/admin_purchase_orders.png",
      moduleKey: "INVENTORY",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "po-workflows",
          title: "Creating & Receiving POs",
          content: [
            "Draft purchase orders based on low-stock inventory alerts, export PO records, and log incoming stock receipts."
          ]
        }
      ]
    },
    {
      id: "employee-management",
      name: "Employee Directory & Attendance",
      path: "/client/:orgId/employees",
      breadcrumbs: ["Management Backend", "Staff Directory"],
      description: "Add new employees, configure job roles, and review staff profiles.",
      screenshot: "/src/assets/screenshots/admin_employees.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "employee-onboarding",
          title: "Onboarding Staff",
          content: [
            "Onboard new employees by specifying name, phone, email, base salary, and designated role.",
            "If an employee is created without specifying an explicit custom role, the system automatically assigns the baseline 'Employee' role with general self-service permissions."
          ]
        }
      ]
    },
    {
      id: "attendance-management",
      name: "Staff Attendance Logs",
      path: "/client/:orgId/attendance",
      breadcrumbs: ["Management Backend", "Attendance Logs"],
      description: "Review staff clock-in/clock-out timestamps and GPS geofence checks.",
      screenshot: "/src/assets/screenshots/admin_attendance.png",
      moduleKey: "HRM",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "attendance-ops",
          title: "Geofenced Check-Ins",
          content: [
            "Monitors staff clock-in logs. Clock-ins include GPS coordinates verified against outlet location boundaries."
          ]
        }
      ]
    },
    {
      id: "shift-scheduler",
      name: "Shift Scheduler",
      path: "/client/:orgId/shift-scheduler",
      breadcrumbs: ["Management Backend", "Shift Scheduler"],
      description: "Weekly scheduler to arrange waiter, cashier, and chef shift rosters.",
      screenshot: "/src/assets/screenshots/admin_shift_scheduler.png",
      moduleKey: "HRM",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "shift-planning",
          title: "Roster Management",
          content: [
            "Weekly roster grid allowing managers to assign staff to morning, evening, and night shifts."
          ]
        }
      ]
    },
    {
      id: "voucher-settings",
      name: "Voucher Settings (Employee Rewards)",
      path: "/client/:orgId/voucher",
      breadcrumbs: ["Management Backend", "Voucher Settings"],
      description: "Issue employee performance vouchers and internal reward incentives.",
      screenshot: "/src/assets/screenshots/admin_vouchers.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "vouchers-vs-coupons",
          title: "Vouchers vs. Coupons Distinction",
          content: [
            "It is important to distinguish between Vouchers and Coupons in OutletOps:",
            "• Vouchers: Internal employee reward codes issued to staff members for good performance or shift milestones, redeemable in their staff wallet.",
            "• Coupons: Customer-facing checkout discount codes created by admins to offer percentage or flat discounts at POS checkout."
          ]
        }
      ]
    },
    {
      id: "coupon-configurations",
      name: "Coupon Configurations (Customer Discounts)",
      path: "/client/:orgId/coupons",
      breadcrumbs: ["Management Backend", "Coupon Config"],
      description: "Create customer discount codes, promotional offers, and checkout discount rules.",
      screenshot: "/src/assets/screenshots/admin_coupons.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "coupon-campaigns",
          title: "Customer Checkout Discounts",
          content: [
            "Configure promo codes for POS or QR menu ordering:",
            "• Calculation: Percentage off (e.g. 15% off) or flat cash discount.",
            "• Usage Limits: Enforce usage caps (e.g. limit to 50 uses). If an order using a single-use coupon is cancelled, the usage counter automatically reverses!"
          ]
        }
      ]
    },
    {
      id: "sop-list",
      name: "SOP Directory",
      path: "/client/:orgId/sop",
      breadcrumbs: ["Management Backend", "SOP List"],
      description: "Standard Operating Procedures covering kitchen safety, hygiene, and service standards.",
      screenshot: "/src/assets/screenshots/admin_sop.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter"],
      sections: [
        {
          id: "sops-oversight",
          title: "Operational Compliance",
          content: [
            "Publish departmental procedure guides for staff training and compliance auditing."
          ]
        }
      ]
    },
    {
      id: "salary-management",
      name: "Salary & Payroll",
      path: "/client/:orgId/salary-management",
      breadcrumbs: ["Management Backend", "Salary Management"],
      description: "Manage monthly staff salaries, process payroll runs, and view salary ledgers.",
      screenshot: "/src/assets/screenshots/admin_salary.png",
      moduleKey: "PAYROLL",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "payroll-processing",
          title: "Payroll Ledgers",
          content: [
            "Calculates monthly staff pay based on base salary, attendance logs, approved advances, and bonus credits."
          ]
        }
      ]
    },
    {
      id: "audit-logs",
      name: "Activity Audit Logs",
      path: "/client/:orgId/logs",
      breadcrumbs: ["Management Backend", "Audit Logs"],
      description: "Detailed security audit trail tracking manager overrides, menu edits, and system changes.",
      screenshot: "/src/assets/screenshots/admin_logs.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "audit-trail",
          title: "System Audit Trail",
          content: [
            "Logs user ID, IP address, timestamp, and action description for administrative overrides, bill voids, and settings updates."
          ]
        }
      ]
    },
    {
      id: "support-desk",
      name: "Live Support Desk",
      path: "/client/:orgId/live-support",
      breadcrumbs: ["Management Backend", "Support Desk"],
      description: "Direct real-time support chat connecting restaurant managers to OutletOps operators.",
      screenshot: "/src/assets/screenshots/admin_live_support.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "client-support",
          title: "Support Messaging",
          content: [
            "Open live chat tickets with platform superadmins to request assistance or report platform questions."
          ]
        }
      ]
    },
    {
      id: "my-wallet",
      name: "My Wallet",
      path: "/client/:orgId/wallet",
      breadcrumbs: ["Management Backend", "My Wallet"],
      description: "Personal payment ledger showing salary credits, claimed vouchers, and payouts.",
      screenshot: "/src/assets/screenshots/admin_wallet.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Chef", "Waiter", "Cashier"],
      sections: [
        {
          id: "wallet-ledger",
          title: "Personal Pay Ledger",
          content: [
            "Accessible to all staff roles to review monthly salary credits, voucher balances, and expense payouts."
          ]
        }
      ]
    },
    {
      id: "integrations-desk",
      name: "Integrations Desk",
      path: "/client/:orgId/integrations",
      breadcrumbs: ["Management Backend", "Integrations"],
      description: "Configure third-party food aggregators (Zomato, Swiggy) and WhatsApp messaging.",
      screenshot: "/src/assets/screenshots/admin_integrations.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "integrations-setup",
          title: "Aggregators & WhatsApp Sync",
          content: [
            "Manage Zomato and Swiggy order sync connections and configure WhatsApp order notifications."
          ]
        }
      ]
    },
    {
      id: "payment-gateways",
      name: "Payment Gateways Config",
      path: "/client/:orgId/payment-gateways",
      breadcrumbs: ["Management Backend", "Payment Gateways"],
      description: "Link real payment gateways (Razorpay live, PayTM ready) to accept digital payments.",
      screenshot: "/src/assets/screenshots/admin_payment_gateways.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "gateway-link-pattern",
          title: "Link Many, One Active Architecture",
          content: [
            "OutletOps uses a 'Link Many, One Active' pattern for gateway configurations (`OrgPaymentGatewayLink`):",
            "• Razorpay: Live end-to-end (order creation, signature-verified webhooks, auto table clearing on payment).",
            "• PayTM: Code-complete integration awaiting production credentials.",
            "• PhonePe: Planned for future rollout."
          ]
        }
      ]
    },
    {
      id: "role-permissions-config",
      name: "Role Management",
      path: "/client/:orgId/roles",
      breadcrumbs: ["Management Backend", "Role Management"],
      description: "Create custom localized roles (e.g., Shift Supervisor, Bar Manager) and tune permissions.",
      screenshot: "/src/assets/screenshots/admin_roles.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "permissions-tuning",
          title: "Custom Role Creation",
          content: [
            "Create custom roles with specific `pageSlug` and `permissionKey` check-boxes for localized team structures."
          ]
        }
      ]
    },
    {
      id: "notifications-center",
      name: "Notifications Center",
      path: "/client/:orgId/notifications",
      breadcrumbs: ["Management Backend", "Notifications"],
      description: "System notifications inbox for operational alerts, low stock warnings, and approvals.",
      screenshot: "/src/assets/screenshots/admin_notifications.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "notifications-inbox",
          title: "Operational Alerts Inbox",
          content: [
            "Displays system alerts including low stock threshold warnings, leave submissions, and waiter call escalations."
          ]
        }
      ]
    },
    {
      id: "admin-settings",
      name: "General Settings",
      path: "/client/:orgId/settings",
      breadcrumbs: ["Management Backend", "General Settings"],
      description: "Primary configuration screen for legal business details, GSTIN tax rates, and receipt headers.",
      screenshot: "/src/assets/screenshots/admin_settings.png",
      moduleKey: "MAIN",
      roles: ["Admin"],
      sections: [
        {
          id: "general-configs",
          title: "Outlet Legal & Tax Configuration",
          content: [
            "Configure legal outlet details printed on customer bills:",
            "• Legal Name & Address: Header text on receipts.",
            "• GSTIN Code: Government business registration identifier.",
            "• Tax rates: your GST rates (one marked default, used for every item without its own rate) and a VAT rate for liquor. Set them in Settings → Billing & Taxes. See Getting Started → Taxes Explained."
          ]
        }
      ]
    }
  ]
};

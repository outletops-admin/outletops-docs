import type { CategoryGroup } from '../docsData';

export const superadmin: CategoryGroup = {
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "sa-metrics",
          title: "Aggregate Performance Metrics",
          content: [
            "The Operations Dashboard provides a high-level real-time overview of the entire OutletOps ecosystem. Superadmins can monitor franchise statuses, system loads, and subscription health indices at a glance.",
            "Key widgets and graphs displayed on this screen include:",
            "• Total Active Organizations: The cumulative count of active tenant registrations currently active across the platform.",
            "• Monthly Recurring Revenue (MRR): Compiled summary of billing cycles, monthly subscriptions, and usage-based invoice volumes.",
            "• Active POS Registers: Live heartbeat monitoring showing how many touchscreen terminal registers are currently online.",
            "• Live Support Feed: Active ticker displaying unresolved technical tickets submitted by restaurant managers."
          ]
        },
        {
          id: "diagnostics",
          title: "System Diagnostics & API Latency",
          content: [
            "This panel also tracks underlying server response metrics. If any third-party database or server instance suffers high latency or connection drops, the Superadmin Dashboard displays a flashing status alert.",
            "This lets platform operators quickly identify cloud infrastructure bottlenecks before they affect POS counters on the restaurant floor."
          ],
          callout: {
            type: "note",
            title: "Network Status Updates",
            content: "Heartbeat checks are conducted every 60 seconds. A red indicator next to an organization indicates their local internet or server gateway has lost connection."
          }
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "tenant-management",
          title: "Directory Actions",
          content: [
            "The Organizations Directory lists all onboarded restaurant brands and franchise groups.",
            "Superadmins can perform several primary administrative actions directly from this dashboard:",
            "• Advanced Search: Find individual tenant accounts by business email, billing contact name, or subdomain identifier.",
            "• Active/Suspended Toggle: Toggling this off immediately disables terminal logins for the brand. This is a critical security and billing override.",
            "• Detail Auditing: Inspect active employee count, menu count, and payment ledger files."
          ]
        },
        {
          id: "tenant-suspensions",
          title: "Handling Delinquent Accounts & Suspensions",
          content: [
            "When an organization's subscription expires or a payment fails, they enter a 3-day grace period. After this, their status will auto-toggle to Suspended. Managers attempting to access the backend will see an 'Account Suspended' banner, and POS cashiers will be blocked from opening new registers until the invoice is settled."
          ],
          callout: {
            type: "warning",
            title: "Data Preservation",
            content: "Suspending an organization does not delete their database or menu catalog. Their records are preserved for 90 days before permanent purging."
          }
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "provision-steps",
          title: "Configuring a Brand Profile",
          content: [
            "When onboarding a new brand, Superadmins use the Provision Brand Wizard to initialize their database container and settings:",
            "• Brand Name: Legal business name printed on bills (e.g. Spice Route Kitchen).",
            "• Subdomain Slug: Alphanumeric subdomain used to route requests (e.g., `spiceroute` maps to `spiceroute.outletops.com`).",
            "• Taxes & Currency: Default currency code and primary tax identifier details.",
            "• Module Configuration: Check module boxes (MAIN, POS, HRM, PAYROLL) to enable or disable features based on their subscription tier."
          ],
          callout: {
            type: "warning",
            title: "URL Slug Constraints",
            content: "Double-check slug spelling before finalizing. Subdomain URLs partition databases and cannot be modified later without data migration."
          }
        },
        {
          id: "onboarding-flow",
          title: "Automated Onboarding Dispatch",
          content: [
            "Once you click 'Provision Brand', the system automatically creates the organization schema, logs the transaction, and sends an automated onboarding email containing credentials to the designated brand administrator."
          ]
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "global-roles-setup",
          title: "Publishing Roles & Permissions Templates",
          content: [
            "To save managers from configuring detailed page authorization grids from scratch, Superadmins establish global role templates:",
            "• Role Title: Standard title (e.g. Head Waiter, Register Cashier, Prep Chef).",
            "• Default Permissions: Preselected check-boxes for allowed dashboard paths and POS controls.",
            "• Sync Action: Tapping 'Sync Templates' deploys the default templates to all locations immediately."
          ]
        },
        {
          id: "role-overrides",
          title: "Role Customization & Local Custom Roles",
          content: [
            "While global templates set the starting baseline, individual restaurant managers retain the ability to create unique, localized roles (e.g., 'Shift Supervisor') to handle exceptions within their specific operations."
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "modules-options",
          title: "Feature Flags & Limits",
          content: [
            "Superadmins can configure system limits and toggle advanced features for each organization:",
            "• Staff limits: Maximum employees allowed per subscription tier.",
            "• Menu limits: Maximum active menu items allowed in the POS database.",
            "• Feature switches: Turn on new features like AI Forecasting or SMS notifications for selected beta test locations."
          ]
        },
        {
          id: "api-throttling",
          title: "API Gateways & Throttling Limits",
          content: [
            "Manage API limits for organizations using extensive CRM integrations. This keeps massive promotional broadcasts from bogging down database responsiveness for other tenants."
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "themes-scheduling",
          title: "Customizing Portal Visuals",
          content: [
            "Maintain an active brand feel. Superadmins can push visual configurations system-wide:",
            "• Theme Colors: Configure custom primary/secondary gradients.",
            "• Start & End Schedule: Schedule themes (e.g. Winter Holiday, Diwali, Halloween) to apply and revert automatically.",
            "• Login Branding: Upload custom background graphics for login portals."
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "system-configs",
          title: "Mail Relays & Backups",
          content: [
            "Manage global variables that power transactional and background communications:",
            "• SMTP Configuration: Mail gateway credentials for password resets, order confirmations, and invoices.",
            "• Backup Scheduling: Automated database snap-shots saved to secure cloud buckets.",
            "• Map Integration: API keys for delivery tracking map coordinates."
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "support-features",
          title: "Operational Support Desk",
          content: [
            "The Live Support Hub connects Superadmins directly to restaurant managers facing hardware or platform issues:",
            "• Ticket Management: Filter help tickets by urgency (Critical, Normal) and status.",
            "• Live Chat: Send instant messages, troubleshooting logs, and links.",
            "• Agent Assignments: Delegate issues to customer success representatives."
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
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "billing-operations",
          title: "Subscription Audits",
          content: [
            "Review transaction trails and invoices:",
            "• Subscription tracking: Check organization payment status and renewal dates.",
            "• Receipt exports: Print or export PDF invoices.",
            "• Manual Adjustments: Manually clear invoices paid via bank wire transfer."
          ]
        }
      ]
    }
  ]
};

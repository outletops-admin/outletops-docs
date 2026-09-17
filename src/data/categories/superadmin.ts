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
      description: "Global monitoring dashboard displaying tenant statistics, active organization counts, and platform diagnostics.",
      screenshot: "/src/assets/screenshots/superadmin_dashboard.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "sa-metrics",
          title: "Aggregate Platform Metrics",
          content: [
            "The Operations Dashboard provides a high-level overview of the entire OutletOps ecosystem. Superadmins can monitor active franchise brands, total registered users, and active module allocations across tenants at a glance.",
            "Key information displayed on this screen includes:",
            "• Total Active Organizations: The count of active restaurant tenants currently provisioned on the platform.",
            "• Active System Users: Total count of administrative and employee accounts across all registered organizations.",
            "• Module Distribution: Visual breakdown of enabled platform modules (POS, HRM, PAYROLL, INVENTORY, AI) across tenant subscriptions."
          ]
        },
        {
          id: "platform-overview",
          title: "System Navigation & Quick Actions",
          content: [
            "From the dashboard, platform operators can quickly navigate to organization provisioning, lead inquiries from the public landing site, global role templates, and tenant support channels."
          ],
          callout: {
            type: "note",
            title: "Superadmin Privilege",
            content: "Platform superadmins are unconditionally exempt from per-organization module and feature toggles. However, an individual restaurant's own admin role MUST respect the specific module and feature limits set by the superadmin."
          }
        }
      ]
    },
    {
      id: "organizations-list",
      name: "Organizations Directory",
      path: "/superadmin/organizations",
      breadcrumbs: ["Superadmin Control", "Organizations Manager"],
      description: "Manage, review, suspend, or audit active restaurant tenant accounts across the platform.",
      screenshot: "/src/assets/screenshots/superadmin_organizations.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "tenant-management",
          title: "Directory Actions",
          content: [
            "The Organizations Directory lists all onboarded restaurant brands and franchise outlets.",
            "Superadmins can perform administrative operations directly from this dashboard:",
            "• Tenant Search: Find individual tenant accounts by business name, email, or subdomain slug.",
            "• Active Status: Audit whether an organization is currently active or suspended.",
            "• Detail Auditing: Click any organization to inspect its 5 detail tabs: Overview, Module Access, Invoices, Pricing, and Settings."
          ]
        },
        {
          id: "chain-gap-note",
          title: "Multi-Outlet Chain Architecture (Known Gap)",
          content: [
            "Backend data models (`Chain` and `ChainMenuTemplate`) exist for multi-outlet same-brand linking (e.g. pushing a shared menu template across 6 outlets).",
            "However, there is currently no Superadmin UI screen built to create or manage chains visually — chain linking is currently performed via backend API scripts. This will be integrated into the Superadmin portal in a future release."
          ],
          callout: {
            type: "warning",
            title: "Chain UI Gap",
            content: "Do not look for a 'Chains' tab in the Superadmin menu. Chain linking is functional in backend database models but relies on API provisioning."
          }
        }
      ]
    },
    {
      id: "superadmin-org-detail-overview",
      name: "Org Detail — Overview",
      path: "/superadmin/organizations/:id",
      breadcrumbs: ["Superadmin Control", "Organizations Manager", "Overview"],
      description: "Primary detail view for a specific tenant showing core metadata, staff count, and status.",
      screenshot: "/src/assets/screenshots/superadmin_org_overview.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "org-overview-tab",
          title: "Tenant Profile & Metadata",
          content: [
            "The Overview tab displays general business information for a specific restaurant organization:",
            "• Legal Brand Name & Slug: Business identity and subdomain identifier used for QR ordering links.",
            "• Contact Details: Primary admin email, phone number, and physical address.",
            "• Outlet Capacity: Total employee count, role count, and registered tables."
          ]
        }
      ]
    },
    {
      id: "superadmin-org-detail-module-access",
      name: "Org Detail — Module Access",
      path: "/superadmin/organizations/:id#modules",
      breadcrumbs: ["Superadmin Control", "Organizations Manager", "Module Access"],
      description: "Per-organization module AND feature toggle screen. This is where superadmins enable or disable specific features per tenant.",
      screenshot: "/src/assets/screenshots/superadmin_org_module_access.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "module-access-toggles",
          title: "Per-Org Module & Feature Toggles",
          content: [
            "Superadmins use this screen to control exact feature availability for each organization:",
            "• Module Toggles: Turn entire top-level modules on or off for the tenant (MAIN, POS, HRM, PAYROLL, INVENTORY, AI).",
            "• Feature-Level Toggles: Fine-tune access to specific screens within a module (e.g., turn off 'Kitchen Display' (`pos-kitchen`) while keeping 'Bar Display' (`pos-bar`) on).",
            "• Real-Time Enforcement: When a superadmin disables a feature here, the tenant's own admin and employees immediately lose access to that feature's sidebar link and direct API endpoint."
          ],
          callout: {
            type: "important",
            title: "Module Access vs Platform Modules",
            content: "Module Access is per-tenant toggling of available features. Platform Modules (catalog screen) defines the global master list of system capabilities. Get this distinction right!"
          }
        }
      ]
    },
    {
      id: "superadmin-org-detail-invoices",
      name: "Org Detail — Invoices",
      path: "/superadmin/organizations/:id#invoices",
      breadcrumbs: ["Superadmin Control", "Organizations Manager", "Invoices"],
      description: "Tenant subscription invoice history and payment status ledger.",
      screenshot: "/src/assets/screenshots/superadmin_org_invoices.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "org-invoices-tab",
          title: "Billing Audit Trail",
          content: [
            "Review past invoices, payment receipts, and billing cycle dates for the selected organization.",
            "Superadmins can track whether payments were captured automatically via Razorpay mandates or manually cleared via wire transfer."
          ]
        }
      ]
    },
    {
      id: "superadmin-org-detail-pricing",
      name: "Org Detail — Pricing Calculator",
      path: "/superadmin/organizations/:id#pricing",
      breadcrumbs: ["Superadmin Control", "Organizations Manager", "Pricing"],
      description: "Dynamic per-tenant pricing calculator and manual billing override controls.",
      screenshot: "/src/assets/screenshots/superadmin_org_pricing.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "pricing-calculator",
          title: "Dynamic Subscription Pricing",
          content: [
            "OutletOps uses a dynamic per-org pricing model rather than fixed public pricing plans:",
            "• Calculated Pricing: Computes monthly subscription rates based on base platform fee + active menu item count + enabled modules + employee seats.",
            "• Manual Overrides: Superadmins can set a custom fixed monthly fee (e.g., ₹5,999/mo for a founding customer) with custom notes.",
            "• Exclusive Access: Only superadmins can view or edit this tab. Restaurant admins have no visibility into the pricing formula screen."
          ]
        }
      ]
    },
    {
      id: "superadmin-org-detail-settings",
      name: "Org Detail — Settings",
      path: "/superadmin/organizations/:id#settings",
      breadcrumbs: ["Superadmin Control", "Organizations Manager", "Settings"],
      description: "Superadmin-level tenant configuration overrides and account status management.",
      screenshot: "/src/assets/screenshots/superadmin_org_settings.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "org-settings-tab",
          title: "Tenant Configurations",
          content: [
            "Manage high-level tenant properties including active/suspended account status, custom database flags, and legal contact details."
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
      screenshot: "/src/assets/screenshots/superadmin_create_org.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "provision-steps",
          title: "Configuring a Brand Profile",
          content: [
            "When onboarding a new brand, Superadmins use the Provision Brand Wizard to set up their profile:",
            "• Brand Name: Legal business name printed on customer bills.",
            "• Subdomain Slug: Alphanumeric slug used to route QR menu requests (e.g. `malabar-coast-kitchen`).",
            "• Contact & Address: Primary admin contact email, phone, and outlet address.",
            "• Initial Admin Credentials: Set default username and password for the restaurant owner."
          ]
        }
      ]
    },
    {
      id: "superadmin-leads",
      name: "Contact Form Leads",
      path: "/superadmin/leads",
      breadcrumbs: ["Superadmin Control", "Leads Manager"],
      description: "Review landing site contact form inquiries with category tags and resolution status.",
      screenshot: "/src/assets/screenshots/superadmin_leads.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "leads-management",
          title: "Sales & Support Leads",
          content: [
            "Contact form submissions from `outletops.com` land in this dashboard:",
            "• Inquiry Category: Chip tags indicating inquiry type (Sales, Technical Support, Demo Request).",
            "• Status Tracking: Mark leads as New, Contacted, or Closed.",
            "• Contact Information: View submitter name, restaurant name, email, phone number, and message notes."
          ]
        }
      ]
    },
    {
      id: "global-roles",
      name: "Global Roles Manager",
      path: "/superadmin/global-roles",
      breadcrumbs: ["Superadmin Control", "Global Roles"],
      description: "Predefine employee roles (Waiter, Cashier, Chef) seeded into new restaurant accounts.",
      screenshot: "/src/assets/screenshots/superadmin_roles.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "global-roles-setup",
          title: "Publishing Role Templates",
          content: [
            "Superadmins establish global baseline role templates for new organizations:",
            "• Role Titles: Standard titles (e.g. Waiter, Head Chef, Cashier, Manager).",
            "• Preselected Permissions: Default page slugs and API permissions assigned to each role."
          ]
        }
      ]
    },
    {
      id: "platform-modules-catalog",
      name: "Platform Modules Catalog",
      path: "/superadmin/modules",
      breadcrumbs: ["Superadmin Control", "Platform Modules"],
      description: "Master catalog defining all modules and feature keys available across the OutletOps platform.",
      screenshot: "/src/assets/screenshots/superadmin_modules.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "platform-modules-catalog-desc",
          title: "Master Module & Feature Definitions",
          content: [
            "The Platform Modules screen displays the master system taxonomy:",
            "• Module Definitions: Master modules (`MAIN`, `POS`, `HRM`, `PAYROLL`, `INVENTORY`, `AI`).",
            "• Feature Registry: All individual `pageSlug` and `featureKey` definitions that can be assigned to organizations.",
            "• Note on Distinction: This catalog defines what features CAN exist in the software. The Module Access tab on an org's detail page controls which of these features are ACTUALLY toggled on for that specific tenant."
          ]
        }
      ]
    },
    {
      id: "seasonal-themes",
      name: "Seasonal Themes",
      path: "/superadmin/themes",
      breadcrumbs: ["Superadmin Control", "Seasonal Themes"],
      description: "Schedule system-wide visual changes, holiday banners, and accent color palettes.",
      screenshot: "/src/assets/screenshots/superadmin_themes.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "themes-scheduling",
          title: "Global Theme Scheduling",
          content: [
            "Superadmins can configure global theme overrides (e.g. Diwali, Festive Season) with primary colors and date windows that automatically brand tenant login portals during holiday events."
          ]
        }
      ]
    },
    {
      id: "superadmin-settings",
      name: "Platform Settings",
      path: "/superadmin/settings",
      breadcrumbs: ["Superadmin Control", "Platform Settings"],
      description: "Configure system preferences, SMTP mail relays, and backup defaults.",
      screenshot: "/src/assets/screenshots/superadmin_settings.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "system-configs",
          title: "Mail Relays & Infrastructure Defaults",
          content: [
            "Manage global variables powering transactional emails (SMTP gateway settings), default currency defaults, and system notifications."
          ]
        }
      ]
    },
    {
      id: "live-support-hub",
      name: "Live Support Hub",
      path: "/superadmin/live-support",
      breadcrumbs: ["Superadmin Control", "Live Support"],
      description: "Real-time support portal to chat with restaurant managers across organizations.",
      screenshot: "/src/assets/screenshots/superadmin_live_support.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "support-features",
          title: "Operational Support Desk",
          content: [
            "Connects Superadmins directly to restaurant managers facing operational queries:",
            "• Per-Org Threads: Incoming chat channels organized by restaurant tenant.",
            "• Real-Time Chat: Powered by Socket.IO (`SUPERADMIN_SUPPORT` room) for instant messaging."
          ]
        }
      ]
    },
    {
      id: "payments-invoices",
      name: "Platform Payments & Invoices",
      path: "/superadmin/payments",
      breadcrumbs: ["Superadmin Control", "Payments & Invoices"],
      description: "Master subscription ledger tracking platform invoice collection.",
      screenshot: "/src/assets/screenshots/superadmin_payments.png",
      moduleKey: "SUPERADMIN",
      roles: ["Superadmin"],
      sections: [
        {
          id: "billing-operations",
          title: "Subscription Invoices Audit",
          content: [
            "Review platform-wide payment collection trails, view PDF receipts, and audit recurring Razorpay mandates."
          ]
        }
      ]
    }
  ]
};

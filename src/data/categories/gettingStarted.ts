import type { CategoryGroup } from '../docsData';

export const gettingStarted: CategoryGroup = {
  id: "getting-started",
  name: "Getting Started",
  articles: [
    {
      id: "system-overview",
      name: "System Overview",
      breadcrumbs: ["Getting Started", "System Overview"],
      description: "An operational introduction to the OutletOps restaurant management ecosystem, detailing modular coordination and core data routing.",
      screenshot: "/src/assets/screenshots/login.png",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Cashier", "Waiter", "Chef"],
      sections: [
        {
          id: "ecosystem-intro",
          title: "What is OutletOps?",
          content: [
            "OutletOps is a unified management and Point of Sale (POS) system built specifically for the food and beverage industry, including restaurants, QSR chains, cafes, and bars.",
            "Instead of managing multiple disconnected tools for employee time tracking, food inventory, checkout counters, and aggregator orders, OutletOps bundles everything into a single secure platform.",
            "Our primary mission is to streamline F&B management, providing a unified source of truth that coordinates front-of-house hospitality, back-of-house kitchen prep, and administrative operational planning."
          ],
          callout: {
            type: "tip",
            title: "Operational Efficiency",
            content: "By centralizing operations, you reduce register leakage, eliminate order delays, and automate your inventory reorder cycles."
          }
        },
        {
          id: "business-value",
          title: "Business Value & ROI",
          content: [
            "Operating a food service business requires high coordination. Single-point POS solutions often fail because they lack real-time integration with staff schedules or ingredient stocks.",
            "OutletOps drives immediate bottom-line impact through:",
            "• Revenue Protection: Block unauthorized discounts and register leakage with mandatory manager approvals.",
            "• Cost Control: Minimize ingredient waste and spoilage using recipe-costing analysis and automated stock deductions.",
            "• Labor Optimization: Schedule shifts based on forecasted sales demand, minimizing expensive overstaffing during quiet hours."
          ]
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
        },
        {
          id: "data-routing",
          title: "Core Data Routing & Safety",
          content: [
            "OutletOps is built on a secure, isolated database architecture. Each restaurant brand runs in a separate tenant compartment, guaranteeing that menu data, employee records, and daily sales numbers remain private and protected.",
            "All terminal traffic is encrypted over HTTPS/WSS, ensuring that checkout counters can communicate safely with cloud servers in real time."
          ]
        }
      ]
    },
    {
      id: "initial-setup-checklist",
      name: "Initial Setup Checklist",
      breadcrumbs: ["Getting Started", "Initial Setup"],
      description: "Complete these steps to set up your restaurant's tax registry, floor layout plans, menu catalog, and employee logins.",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "tax-and-legal-setup",
          title: "1. Brand Details & Taxes Configuration",
          content: [
            "Before take-off, open the Management Backend and navigate to General Settings. You must set up tax rules so register calculations match regional legal receipts:",
            "• Input your brand's legal business name and outlet address. This text appears exactly at the top of printed bills.",
            "• Type in your regional GSTIN or tax registration number.",
            "• Configure your GST rate in Settings → Billing & Taxes (usually 5% for standard dine-in). Alcohol is outside GST: put liquor categories in the Bar group with your state VAT rate (see Restaurant Onboarding → Billing & Taxes)."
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
            "• Define Seating Sections (e.g., Ground Floor, Rooftop AC, Outdoor Garden).",
            "• Add tables, allocate seat capacities, and specify table numbers.",
            "• Download generated table QR codes to allow customers to order from their tables."
          ]
        },
        {
          id: "menu-catalog-setup",
          title: "3. Uploading the Menu",
          content: [
            "Populate menu items by navigating to POS Operations → Menu Catalog Manager:",
            "• Create categories first (e.g. Appetizers, Main Course, Shakes).",
            "• Add menu items with prices and link them to their category.",
            "• Toggle vegetarian/non-vegetarian filters to help waitstaff answer customer queries."
          ]
        },
        {
          id: "staff-invitations",
          title: "4. Staff Roles & Credentials",
          content: [
            "Once configuration is completed, you must onboard your staff members by creating their profiles in the Employee Manager. Define their roles (e.g. Waiter, Cashier, Chef) to automatically set their access limits across the POS and backend portals. Send invitation codes so they can set up their secure login passwords."
          ]
        }
      ]
    }
  ]
};

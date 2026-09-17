import type { CategoryGroup } from '../docsData';

export const pos: CategoryGroup = {
  id: "pos-operations",
  name: "POS Operations",
  articles: [
    {
      id: "pos-dashboard",
      name: "POS Dashboard",
      path: "/pos/:orgId/dashboard",
      breadcrumbs: ["POS Operations", "POS Dashboard"],
      description: "Cashier sales summary, live order flow, and register drawer tracking.",
      screenshot: "/src/assets/screenshots/pos_dashboard.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "pos-daily-sales",
          title: "Register Sales Tracking",
          content: [
            "The POS Dashboard provides real-time monitoring for register operators and supervisors:",
            "• Payment Breakdowns: Monitor cash drawer totals, card payments, and online/UPI settlements in real time.",
            "• Order Flow Status: Live counts showing orders in 'Preparing' (kitchen), 'Ready' (waiting for pickup/service), and 'Served' (completed).",
            "• Register Drawer Float: Record starting cash floats to ensure drawer balancing at shift end."
          ]
        }
      ]
    },
    {
      id: "floor-manager-waiter",
      name: "Table Floor Manager (Waiter View)",
      path: "/pos/:orgId/waiter",
      breadcrumbs: ["POS Operations", "Table Floor Manager"],
      description: "Visual floor map for waitstaff to check table occupancy, start orders, and manage table turns.",
      screenshot: "/src/assets/screenshots/pos_waiter.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Waiter", "Cashier"],
      sections: [
        {
          id: "floor-plan-overview",
          title: "Monitoring Floor Layouts",
          content: [
            "The Table Floor Manager displays a real-time floor map of dining sections:",
            "• Green (Available): Ready for seating guests. Tap to select guest count and open the Order Terminal.",
            "• Orange (Occupied): Active dining order in prep or served state.",
            "• Red (Billing / Unpaid): Bill requested or printed, awaiting final payment collection.",
            "• Auto Waiter Assignment: Tables are assigned round-robin across on-duty waiters."
          ]
        }
      ]
    },
    {
      id: "touch-order-terminal",
      name: "Touch Order Terminal",
      path: "/pos/:orgId/order/:tableId",
      breadcrumbs: ["POS Operations", "Order Terminal"],
      description: "High-speed menu touch panel for waiters and cashiers to build carts, add modifiers, and send KOTs.",
      screenshot: "/src/assets/screenshots/pos_waiter.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Waiter", "Cashier"],
      sections: [
        {
          id: "fast-order-placement",
          title: "Placing Orders & KOT Dispatch",
          content: [
            "Optimized for rapid touch interaction during busy service hours:",
            "• Category Filters: Tap category buttons to filter dishes instantly.",
            "• Send KOT: Sends order items to station displays (Kitchen/Bar) and prints tickets.",
            "• Already Paid — Close Table: For table QR orders paid online, staff can close the table directly once items are served."
          ]
        }
      ]
    },
    {
      id: "kds-kitchen-display",
      name: "Kitchen & Bar Display (KDS)",
      path: "/pos/:orgId/kitchen",
      breadcrumbs: ["POS Operations", "KDS Screen"],
      description: "Monitors active orders in real time. Kitchen and Bar Display share ONE underlying route filtered by station tabs.",
      screenshot: "/src/assets/screenshots/pos_kitchen_tab.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Chef"],
      sections: [
        {
          id: "shared-kds-route",
          title: "Shared Route Architecture (Kitchen & Bar Tabs)",
          content: [
            "A key design pattern in OutletOps: Kitchen Display (`pos-kitchen`) and Bar Display (`pos-bar`) share ONE underlying page route (`/pos/:orgId/kitchen`):",
            "• Station Tabs: The top header provides 'Kitchen', 'Bar', and 'All' station tabs to filter order tickets.",
            "• Permission-Driven Visibility: If an org has Kitchen Display enabled but Bar Display disabled, the page automatically locks to the Kitchen tab (and hides Bar/All tabs).",
            "• Ticket Aging & Alarms: Order cards highlight timer alerts, and an audio alarm loops until tickets are acknowledged."
          ],
          callout: {
            type: "important",
            title: "Shared KDS Architecture",
            content: "Kitchen Display and Bar Display are not two separate codebases — they are two views of the same underlying screen filtered by station key!"
          }
        }
      ]
    },
    {
      id: "table-layout-manager",
      name: "Table Layout Manager",
      path: "/pos/:orgId/tables",
      breadcrumbs: ["POS Operations", "Table Layout Manager"],
      description: "Edit restaurant table maps, seating capacities, sections, and mandatory cleaning verification photos.",
      screenshot: "/src/assets/screenshots/pos_tables.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "tables-layout-ops",
          title: "Floor Section & Table Management",
          content: [
            "Configure floor zones (Main Dining, AC Hall, Garden Patio), arrange table coordinates, set seating capacity, and require cleaning photos before resetting table status from 'cleaning' back to 'Available'."
          ]
        }
      ]
    },
    {
      id: "menu-catalog-manager",
      name: "Menu Catalog Manager",
      path: "/pos/:orgId/menu",
      breadcrumbs: ["POS Operations", "Menu Catalog"],
      description: "Manage menu dishes, category station assignments (Kitchen/Bar/Both/None), and price discounts.",
      screenshot: "/src/assets/screenshots/pos_menu.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "category-station-setting",
          title: "Category Station Routing & Discount (%)",
          content: [
            "Manage menu catalog settings:",
            "• Category Station Setting: Each category defines its prep station (`Kitchen`, `Bar`, `Both`, `None`). This setting determines which KDS tab (Kitchen tab vs Bar tab) receives an item's order ticket!",
            "• Discount (%): Setting a discount value (0–100%) applies a percentage discount off the item price across staff cart, public QR menu, invoices, and online gateway checkouts.",
            "• Stock Toggle (86-ing): Toggle items unavailable immediately when ingredients run out."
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
      screenshot: "/src/assets/screenshots/pos_menu_engineering.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "matrix-classifications",
          title: "BCG Menu Classifications",
          content: [
            "Classifies dishes into four categories based on sales volume and profit margins:",
            "• Stars: High volume, high margin.",
            "• Plowhorses: High volume, low margin.",
            "• Puzzles: Low volume, high margin.",
            "• Dogs: Low volume, low margin."
          ]
        }
      ]
    },
    {
      id: "food-cost-trend-report",
      name: "Food Cost Trend Report",
      path: "/pos/:orgId/reports/food-cost",
      breadcrumbs: ["POS Operations", "Food Cost Trend"],
      description: "Track raw material expenditure ratios and food cost percentage trends over time.",
      screenshot: "/src/assets/screenshots/pos_food_cost.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "food-cost-analysis",
          title: "Food Cost Analytics",
          content: [
            "Monitors food cost percentages against sales revenue across selected date ranges to optimize gross profit margins."
          ]
        }
      ]
    },
    {
      id: "delivery-hub",
      name: "Orders / Delivery Hub",
      path: "/pos/:orgId/delivery",
      breadcrumbs: ["POS Operations", "Delivery Hub"],
      description: "Centralized hub for Dine-in, Takeaway, Zomato, and Swiggy orders with per-source tabs.",
      screenshot: "/src/assets/screenshots/pos_delivery.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "delivery-ops",
          title: "Multi-Source Order Hub",
          content: [
            "Centralizes all incoming orders in one place:",
            "• Source Tabs: Filter by All, Dine-in, Takeaway, Zomato, or Swiggy.",
            "• Order Tracking: Monitor fulfillment stage across direct counter sales and aggregator orders."
          ]
        }
      ]
    },
    {
      id: "petty-cash-logger",
      name: "Register Expenses Logger",
      path: "/pos/:orgId/expenses",
      breadcrumbs: ["POS Operations", "Petty Cash"],
      description: "Log register cash drawer expenses for emergency purchases or petty cash payouts.",
      screenshot: "/src/assets/screenshots/pos_expenses.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "expenses-ops",
          title: "Register Cash Expenses",
          content: [
            "Log petty cash payouts directly from the drawer (e.g. emergency ice purchase). Automatically subtracted from cash float during day-end drawer audit."
          ]
        }
      ]
    },
    {
      id: "variance-auditing-report",
      name: "Variance Auditing Report",
      path: "/pos/:orgId/reports/variance",
      breadcrumbs: ["POS Operations", "Variance Auditing"],
      description: "Audit theoretical ingredient consumption against physical stock counts to detect kitchen waste.",
      screenshot: "/src/assets/screenshots/pos_report_variance.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "variance-audit-calculations",
          title: "Theoretical vs. Actual Stock Loss",
          content: [
            "Calculates ingredient discrepancies: `Theoretical Consumption - Actual Consumption = Variance`. Identifies inventory shrinkage, kitchen waste, and portion control issues."
          ]
        }
      ]
    },
    {
      id: "voided-items-report",
      name: "Voided Items Report",
      path: "/pos/:orgId/reports/voided",
      breadcrumbs: ["POS Operations", "Voided Items"],
      description: "Audit trail report of cancelled orders, voided dish items, and complimentary markings.",
      screenshot: "/src/assets/screenshots/pos_report_voided.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "voided-items-audit",
          title: "Register Leakage Control",
          content: [
            "Track item void reasons, staff timestamps, and manager approvals to prevent register fraud or unauthorized bill cancellations."
          ]
        }
      ]
    },
    {
      id: "gst-summary-report",
      name: "GST Summary Report",
      path: "/pos/:orgId/reports/gst",
      breadcrumbs: ["POS Operations", "GST Summary"],
      description: "Tax breakdown report detailing taxable sales, CGST, SGST, and IGST totals.",
      screenshot: "/src/assets/screenshots/pos_report_gst.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "gst-breakdown",
          title: "Tax Audit Summary",
          content: [
            "Provides GST tax summaries grouped by tax slabs (5%, 12%, 18%) for monthly tax filing compliance."
          ]
        }
      ]
    },
    {
      id: "day-end-reconciliation",
      name: "Day-End Cash Audit",
      path: "/pos/:orgId/reports/day-end",
      breadcrumbs: ["POS Operations", "Day-End Reconciliation"],
      description: "Reconcile register cash drawers, audit UPI settlement totals, and close out daily registers.",
      screenshot: "/src/assets/screenshots/pos_report_day_end.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "drawer-audit-steps",
          title: "Shift Closing Audit",
          content: [
            "Reconcile physical cash counts against digital sales records to close daily register shifts and detect drawer over/short discrepancies."
          ]
        }
      ]
    },
    {
      id: "feedback-dashboard",
      name: "Customer Feedback Dashboard",
      path: "/pos/:orgId/feedback",
      breadcrumbs: ["POS Operations", "Feedback Dashboard"],
      description: "Monitor customer ratings and feedback submissions collected post-order.",
      screenshot: "/src/assets/screenshots/pos_feedback.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "feedback-ops",
          title: "Customer Satisfaction Review",
          content: [
            "Track customer star ratings, comments, and dining feedback collected via QR menu post-order screens."
          ]
        }
      ]
    }
  ]
};

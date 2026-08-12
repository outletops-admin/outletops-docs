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
      description: "Cashier sales logs and live order status overview.",
      screenshot: "/src/assets/screenshots/pos_dashboard.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "pos-daily-sales",
          title: "Register Sales Tracking",
          content: [
            "The POS Dashboard is the central operational command center for register operators and supervisors. It provides an immediate overview of financial activity and order states for the active business day.",
            "Features of the POS Dashboard include:",
            "• Payment Breakdowns: Monitor cash drawer volumes, card settlements, and digital wallet/UPI payments in real time.",
            "• Order Flow Status: Live counts showing orders currently under 'Preparing' (kitchen stage), 'Ready' (waiting for pickup), or 'Served' (completed).",
            "• Register Drawer Float: Record the opening cash float at shift start to verify drawer balance accuracy during end-of-day audit cycles."
          ]
        },
        {
          id: "shift-open-close",
          title: "Managing Register Shifts",
          content: [
            "Every sales register must be opened with a recorded starting cash float. This establishes a baseline for physical cash accounting. If multiple cashiers operate the same register across different shifts, each shift should be closed and audited separately to ensure individual accountability."
          ],
          callout: {
            type: "tip",
            title: "Drawer Auditing",
            content: "We recommend counting cash float balances before starting any sales entries. This protects the cashier from inheriting discrepancy errors from prior shifts."
          }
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
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Waiter", "Cashier"],
      sections: [
        {
          id: "floor-plan-overview",
          title: "Monitoring Your Floor Layout",
          content: [
            "The Table Floor Manager displays a live map of your restaurant's dining areas. Waitstaff use it to manage table turns, log seat occupancies, and check checkouts at a glance.",
            "The map updates instantly using colored indicators:",
            "• Green (Vacant): Ready to seat new customers. Tap the table block to select the guest count and start a new order.",
            "• Orange (Active Order): The table has an active order being prepared or served. Shows elapsed dining duration and assigned waiter.",
            "• Red (Bill Printed): The check has been printed. The cashier is processing payment before clearing the table."
          ]
        },
        {
          id: "table-operations",
          title: "Split Bills, Table Transfers, & Merging",
          content: [
            "The Table Floor Manager supports advanced table handling actions during live service:",
            "• Table Transfers: Transfer a guest's cart to a different table if they request to move (e.g. from Indoors to Garden). All items and kitchen tickets route automatically.",
            "• Split Bill: Split checks by seat number or divide the total bill into equal fractions (e.g. 3-way split).",
            "• Table Merging: Merge adjacent tables for larger banquet groups, combining their check totals onto a single ticket."
          ],
          callout: {
            type: "note",
            title: "Order Flow Integration",
            content: "Table colors synchronize across all registers. Waiters on the floor and cashiers at the front counter see identical updates in real time."
          }
        }
      ]
    },
    {
      id: "touch-order-terminal",
      name: "Touch Order Terminal",
      path: "/pos/:orgId/order/:tableId",
      breadcrumbs: ["POS Operations", "Order Terminal"],
      description: "High-speed menu panel for waiters to place orders, add modifiers, and print KOT tickets.",
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Waiter", "Cashier"],
      sections: [
        {
          id: "fast-order-placement",
          title: "Placing Orders & Adding Modifiers",
          content: [
            "The Touch Order Terminal is optimized for rapid input during busy hours:",
            "• Categories Sidebar: Tap categories (e.g. Drinks, Pizzas) to filter the menu grid instantly.",
            "• Customizers & Modifiers: Selecting customized items opens the Modifier Dialog. Waiters can add toppings (e.g. extra cheese) or specify prep notes (e.g. 'no onions', 'medium rare').",
            "• Send KOT: Tap 'Send KOT' to print order tickets at kitchen printers and update the kitchen display screens (KDS) immediately."
          ],
          callout: {
            type: "warning",
            title: "Kitchen Routing",
            content: "Double-check modifier requests before tapping 'Send KOT'. Once sent, KOT modifications must be edited manually in the kitchen."
          }
        },
        {
          id: "kot-processing",
          title: "KOT (Kitchen Order Ticket) Operations",
          content: [
            "When 'Send KOT' is clicked, the system prints a receipt at the designated prep station (e.g. Grill station, Bar printer, Hot kitchen). KOTs are sequential and timestamped. If a table places a second order, the system prints an 'Add-on KOT' showing only the new items to avoid double-prep."
          ]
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
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Chef"],
      sections: [
        {
          id: "kds-operations",
          title: "Coordinating Cooking Tasks",
          content: [
            "The Kitchen Display Screen (KDS) replaces paper tickets with interactive displays:",
            "• Preparation Timers: Displays active KOT cards sorted by order time. Timers turn red when target preparation times are exceeded.",
            "• Item Progress: Chefs can check off individual items as they are prepared (notifying waitstaff to pick them up).",
            "• Archive KOT: Tapping 'Done' on a KOT card archives it once all dishes are ready."
          ],
          callout: {
            type: "note",
            title: "Order Recall",
            content: "If a card is archived by mistake, chefs can tap 'Recall' to restore the KOT card back to the screen."
          }
        },
        {
          id: "station-filtering",
          title: "Prep Station Routing & Displays",
          content: [
            "In large kitchens, a single screen is overwhelming. You can filter each KDS monitor by preparation station. For instance, the pizza section KDS will only display pizzas, while the drink bar screen only displays beverage items. This improves speed and prevents communication errors."
          ]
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
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "tables-layout-ops",
          title: "Editing Seating Maps",
          content: [
            "Map your physical dining space in the digital floor plan editor:",
            "• Floor Sections: Group tables into zones like AC Hall, Outdoor Bar, Garden Patio.",
            "• Spatial Coordinates: Arrange table blocks on a grid to match the physical layout.",
            "• Seating Capacities: Specify the seat limit for each table. The system warns waitstaff if an order exceeds capacity limits."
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
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "menu-ops",
          title: "Managing Menu Items",
          content: [
            "Handle rapid changes during live service directly from the POS interface:",
            "• Out of Stock (86-ing): Toggle an item to 'Unavailable' if ingredients run out. Waiters are blocked from selecting it on order terminals.",
            "• Quick Pricing: Adjust prices instantly for limited-time promotions.",
            "• Dietary Filters: Tag items as Veg, Non-Veg, or Vegan to assist customers with allergies."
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
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "matrix-classifications",
          title: "Understanding Menu Classifications",
          content: [
            "The Menu Engineering Matrix automatically classifies your dishes into four categories based on popularity and margins:",
            "• Stars: High profitability and high popularity. Keep these items consistent and feature them prominently on menus.",
            "• Plowhorses: Low profitability but high popularity. Consider increasing prices slightly or adjusting ingredient portions to improve margins.",
            "• Puzzles: High profitability but low popularity. Promote these items through staff suggestions or menu design changes.",
            "• Dogs: Low profitability and low popularity. Consider replacing these dishes or tweaking recipes."
          ]
        },
        {
          id: "business-optimization",
          title: "Applying BCG Matrix Findings",
          content: [
            "Use these classifications to adjust recipes, edit layouts, and train waitstaff. Promoting Puzzles and slightly adjusting pricing on Plowhorses can yield immediate profit increases."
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
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "delivery-ops",
          title: "Online Order Coordination",
          content: [
            "Centralize direct takeouts and third-party deliveries (Zomato/Swiggy) in a single hub:",
            "• Aggregated Feeds: Display all online orders along with customer contact details and delivery addresses.",
            "• Driver Allocation: Assign in-house delivery riders and record dispatch times.",
            "• Order Tracking: Send automatic SMS or WhatsApp updates to customers when their order departs."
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
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "expenses-ops",
          title: "Cash Drawer Expenses",
          content: [
            "Track minor business expenses paid out of the register cash drawer (e.g. emergency produce purchase, minor repairs):",
            "• Expense Logging: Log the amount, category (Produce, Cleaning, Miscellaneous), and details.",
            "• Drawer Balancing: System automatically deducts logged expenses from cash drawer balance calculations during shift reconciliation."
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
      screenshot: "/src/assets/screenshots/pos_variance.png",
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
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
      moduleKey: "POS",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "drawer-audit-steps",
          title: "Shift Closing Audit Process",
          content: [
            "Cashiers and managers complete the Day-End Cash Audit at the end of each business day to detect discrepancy and verify drawer totals:",
            "• Physical Counts: Count actual cash in the register drawer and input it in the Physical Cash field.",
            "• Digital Verification: Verify card/UPI merchant reports and input verified settlement totals.",
            "• Discrepancy Alerts: The system checks physical counts against recorded transactions and flags differences for review."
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
      moduleKey: "POS",
      roles: ["Admin", "Manager"],
      sections: [
        {
          id: "feedback-ops",
          title: "Customer Reviews",
          content: [
            "Track guest satisfaction ratings submitted via dining table feedback QR codes:",
            "• Review Log: Monitor ratings, guest names, and written comments.",
            "• Rating Analytics: Check monthly customer satisfaction trends.",
            "• Automated Promotions: Good reviews (4-5 stars) prompt guests to post on your Google Business page, while low reviews trigger alert emails to the manager."
          ]
        }
      ]
    }
  ]
};

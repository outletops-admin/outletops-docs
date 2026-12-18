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
      id: "taxes-explained",
      name: "Taxes Explained (GST & VAT)",
      breadcrumbs: ["Getting Started", "Taxes Explained"],
      description: "What GST, CGST, SGST, IGST, UTGST and VAT mean, which one applies to what you sell, and how OutletOps works out the tax on every bill. Plain language, with worked examples.",
      moduleKey: "MAIN",
      roles: ["Admin", "Manager", "Cashier"],
      sections: [
        {
          id: "tax-two-kinds",
          title: "1. Two kinds of tax: GST and VAT",
          content: [
            "A restaurant bill in India can carry two different taxes. Which one applies depends on what was sold, not on who is buying.",
          ],
          bullets: [
            "GST (Goods and Services Tax): on food, soft drinks, mocktails, tea, coffee, packaged items and almost everything else. Usually 5% for a standalone restaurant.",
            "VAT (Value Added Tax): on alcohol (liquor, beer, wine). Alcohol for drinking is outside GST, so each state charges its own VAT on it. The percentage depends on your state.",
            "One bill can have both: GST on the food and VAT on the drinks.",
          ],
          callout: {
            type: "important",
            title: "Never put alcohol on GST",
            content: "Charging GST on liquor is wrong in law, and the amount usually differs from the state VAT you owe. Always give liquor a VAT rate. Section 4 shows how.",
          },
        },
        {
          id: "tax-gst-parts",
          title: "2. The parts of GST: CGST, SGST, UTGST and IGST",
          content: [
            "GST is one tax, but the bill shows it split by who receives the money. OutletOps picks the right split for you from your Tax Type and GSTIN.",
          ],
          bullets: [
            "CGST + SGST (normal dine-in): half goes to the central government (CGST) and half to your state (SGST). GST 5% prints as CGST 2.5% + SGST 2.5%.",
            "UTGST: in union territories without their own legislature (Chandigarh, Ladakh, Dadra & Nagar Haveli and Daman & Diu, Andaman & Nicobar, Lakshadweep), the state half is called UTGST instead of SGST. Same amount, different name. OutletOps reads this from the first two digits of your GSTIN.",
            "IGST: when the sale is from one state to another. The whole 5% prints as IGST 5%. Normal dine-in is never IGST. Use it only if your accountant tells you to.",
            "VAT is never split. VAT 20% prints as one VAT line.",
          ],
        },
        {
          id: "tax-settings-meaning",
          title: "3. What each tax setting means",
          content: ["All of these are in Settings → Billing & Taxes → Taxes tab. Service charge and late-night charge are on the Charges tab."],
          bullets: [
            "GST Enabled: switch OFF only if the restaurant is not registered for GST. Then no GST is added. VAT on liquor is still added.",
            "Tax added on top (Tax Inclusive OFF): the menu price is before tax. A ₹100 dish costs ₹105 with 5% GST.",
            "Tax included (Tax Inclusive ON): the menu price already contains the tax. A ₹105 dish stays ₹105: ₹100 food + ₹5 GST inside it.",
            "Composition Scheme: for small businesses registered as Composition dealers. They may not collect GST from customers, so no GST is added and the bill prints as \"Bill of Supply\". VAT on liquor is still added.",
            "Default rate: the GST rate used for any item that has no rate of its own. Make your normal food rate (usually GST 5%) the default.",
            "Separate Food & Bar tax: lets the Food group and the Bar group each have their own rate and their own \"on top / included\" setting. Turn it on if you sell alcohol.",
            "Inter-state (IGST): leave OFF. Food served at your outlet is taxed in your state as CGST + SGST, even when the guest is from another state. OutletOps asks you to confirm before turning it on.",
            "Tax rates: pick GST rates from the list (0, 0.25, 1.5, 3, 5, 18 or 40%). OutletOps splits each into CGST and SGST for you. A rate that isn't a real GST rate, a duplicate, or a service charge added as a \"tax\" is refused, and older ones like that get a red \"Check this rate\" tag.",
          ],
        },
        {
          id: "tax-which-rate",
          title: "4. How each item gets its rate",
          content: [
            "Every menu category belongs to a group: Food, Bar or Other. Put alcohol categories in Bar; soft drinks, mocktails, tea and coffee stay in Food. OutletOps then picks each item's rate in this order:",
          ],
          steps: [
            "The item's own rate, if you set one on the item. On a Bar item this field is called \"VAT rate\"; on a food item it is called \"GST rate\".",
            "Its group's rate, if Separate Food & Bar tax is ON. For example, Bar → your state VAT rate.",
            "The outlet's default rate.",
          ],
          callout: {
            type: "warning",
            title: "Selling alcohol? Do one of these",
            content: "Either switch Separate Food & Bar tax ON and give the Bar group your VAT rate (easiest), or pick the VAT rate on every liquor item. If you do neither, liquor falls back to the default GST rate. The menu item form shows an orange warning when that would happen.",
          },
        },
        {
          id: "tax-examples",
          title: "5. Worked examples",
          content: ["All with GST 5% as the default and a VAT 20% rate for liquor. Your state's VAT percentage may differ."],
          bullets: [
            "Food only, tax on top: ₹620 food → CGST ₹15.50 + SGST ₹15.50 → bill ₹651.",
            "Food only, tax included: ₹620 food → ₹590.48 food + CGST ₹14.76 + SGST ₹14.76 → bill stays ₹620.",
            "Liquor, VAT on top: 2 drinks at ₹400 = ₹800 → VAT ₹160 → bill ₹960.",
            "Liquor, VAT included: ₹800 → ₹666.67 + VAT ₹133.33 → bill stays ₹800.",
            "Mixed bill: ₹620 food (GST 5%) + ₹800 liquor (VAT 20%) + ₹150 packaged drink set to GST 18% → CGST ₹29 + SGST ₹29 + VAT ₹160 → bill ₹1,788. The bill prints Food and Bar as separate sections.",
            "Discount: tax is worked out after the discount. With 10% off the mixed bill above, everything is taxed on the lower amounts → bill ₹1,609.20.",
            "Composition dealer, same mixed bill: no GST, VAT ₹160 still added → bill ₹1,730.",
          ],
        },
        {
          id: "tax-service-charge",
          title: "6. Service charge",
          content: [
            "A service charge is not a tax. Set it up under Settings → Billing & Taxes → Charges tab (a %, and the name printed on the bill).",
          ],
          bullets: [
            "It's optional for the guest. Staff add it in the bill window with one tap and remove it if the guest asks, any time before the bill is paid. Consumer protection guidelines say it can't be added automatically or made compulsory.",
            "It's worked out on the food and drinks after any discount, before tax.",
            "GST is charged on it at the same rate as the food (e.g. 5%). With Separate Food & Bar tax on, the bar's share carries the bar's VAT, unless you choose one rate for it.",
            "Example: ₹1,000 food with a 10% service charge → ₹100 service charge, CGST ₹27.50 + SGST ₹27.50 → bill ₹1,155.",
          ],
          callout: {
            type: "warning",
            title: "Don't add a service charge as a tax rate",
            content: "A \"Service charge 5%\" tax rate makes every bill show it as GST. Use the Service charge setting instead.",
          },
        },
        {
          id: "tax-separate-bills",
          title: "7. Separate Food and Bar bills",
          content: [
            "With Separate Food & Bar tax on, you can also print a table's food and drinks as two bills: Settings → Billing & Taxes → Bills & printing tab.",
          ],
          bullets: [
            "The food bill is a GST tax invoice with your normal bill number. The bar bill (liquor, VAT only) has its own number series, BAR by default.",
            "Each bill shows the other's number. The guest pays once for both.",
            "Keep soft drinks and mocktails in the Food group: they carry GST and belong on the food bill.",
            "In Reports → Tax each bill is its own row, and bar bills are listed apart from the GST bill series.",
          ],
        },
        {
          id: "tax-delivery-apps",
          title: "8. Orders from delivery apps",
          content: [
            "For orders that come through Zomato or Swiggy, the app collects and pays the GST itself. OutletOps therefore adds no tax to those orders.",
          ],
          callout: {
            type: "tip",
            title: "Not sure which rate applies?",
            content: "Rates depend on your type of restaurant and your state. Confirm your GST rate and your state VAT on liquor with your accountant (CA) before going live, and use the bill preview in Settings → Billing & Taxes to check a sample bill.",
          },
        },
      ],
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
            "• Configure your GST rate in Settings → Billing & Taxes (usually 5% for standard dine-in). Alcohol is outside GST: put liquor categories in the Bar group with your state VAT rate. New to GST and VAT? Read Getting Started → Taxes Explained."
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

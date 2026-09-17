import type { CategoryGroup } from '../docsData';

export const publicCategory: CategoryGroup = {
  id: "public-ordering",
  name: "Public Ordering & QR",
  articles: [
    {
      id: "public-qr-menu",
      name: "Public QR Menu",
      path: "/menu/:orgSlug",
      breadcrumbs: ["Public Ordering & QR", "Public QR Menu"],
      description: "Customer-facing QR menu allowing diners to browse categories, view strikethrough price discounts, and place orders directly.",
      screenshot: "/src/assets/screenshots/public_qr_menu.png",
      moduleKey: "PUBLIC",
      roles: ["Customer (Unauthenticated)"],
      sections: [
        {
          id: "qr-browsing-ordering",
          title: "Browsing & Cart Checkout",
          content: [
            "The Public QR Menu is an unauthenticated, mobile-optimized ordering interface reached by scanning table QR codes or visiting `/menu/:orgSlug`:",
            "• Category Navigation: Dishes are grouped logically by categories with vegetarian and non-vegetarian badges.",
            "• Effective Price Calculation: Items with active percentage discounts display strikethrough original prices alongside the discounted price charged at checkout.",
            "• Order Modes: Supports table-scoped dine-in orders (table number pre-baked into the QR URL) and standalone takeaway orders."
          ]
        }
      ]
    },
    {
      id: "public-call-waiter",
      name: "Call Waiter Screen",
      path: "/menu/:orgSlug?table=N",
      breadcrumbs: ["Public Ordering & QR", "Call Waiter Screen"],
      description: "Dedicated screen shown when a customer scans a table QR while that table is currently occupied.",
      screenshot: "/src/assets/screenshots/public_call_waiter.png",
      moduleKey: "PUBLIC",
      roles: ["Customer (Unauthenticated)"],
      sections: [
        {
          id: "waiter-call-escalation",
          title: "Call Waiter & Admin Escalation",
          content: [
            "If a diner scans a table QR code while the table is currently occupied by an active order, the system displays the Call Waiter screen:",
            "• Ring Waiter: Tapping 'Call Waiter' rings the waiter assigned to that table (or all on-duty waiters if unassigned). If no waiter is clocked in, the alarm automatically escalates to ring all restaurant admins!",
            "• Direct Phone Call: Provides a `tel:` link to call the restaurant's contact phone number directly.",
            "• Takeaway Alternative: Offers an explicit link to order takeaway instead of waiting for the table to clear.",
            "• Auto-Polling Availability: Polling automatically re-checks table status every 15s, transitioning the customer to the live menu as soon as staff release the table."
          ]
        }
      ]
    },
    {
      id: "public-order-tracking",
      name: "Order Tracking Page",
      path: "/track/:id",
      breadcrumbs: ["Public Ordering & QR", "Order Tracking"],
      description: "Live order tracking page for customers to follow kitchen preparation stages.",
      screenshot: "/src/assets/screenshots/public_order_tracking.png",
      moduleKey: "PUBLIC",
      roles: ["Customer (Unauthenticated)"],
      sections: [
        {
          id: "order-timeline-privacy",
          title: "Order Timeline & PII Security",
          content: [
            "Reached via SMS/WhatsApp confirmation links after placing an order:",
            "• Live Timeline: Displays progress indicators through `Placed` → `Preparing` → `Ready` → `Served` / `Delivered`.",
            "• Privacy & Security: Designed to prevent customer PII exposure — unauthenticated tracking responses omit customer phone numbers and personal details while rendering order progress safely."
          ]
        }
      ]
    }
  ]
};

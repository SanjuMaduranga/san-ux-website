
const applications = [
  {
    id: "san-ux-pos",
    slug: "pos",
    name: "SAN UX POS",
    shortName: "POS",
    category: "Business Management",
    status: "Available",
    featured: true,

    icon: "/images/applications/pos/icon.png",

    description:
      "A full-featured desktop point-of-sale and inventory management system developed by SAN UX. Built with Electron, React, and Prisma on a local SQLite database, designed for Windows 10 and Windows 11.",

    about:
      "SAN UX POS is a complete desktop point-of-sale and inventory management application developed independently by SAN UX. It is a fully working system featuring secure user authentication, role-based access control, real-time inventory tracking, supplier management, purchase orders, stock adjustments, sales reporting, and local database backup and restore. The application runs entirely offline on a local SQLite database and is being prepared for a free open-source release so users can access both the application and its source code.",

    platform: ["Windows 10", "Windows 11"],

    technologies: [
      "Electron",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Prisma ORM",
      "SQLite",
    ],

    license: "Free open-source release planned",

    features: [
      "Secure login with role-based access control (Admin and Cashier)",
      "Fast point-of-sale billing with barcode scanning and product search",
      "Manual discount support per sale (amount or percentage)",
      "Real-time stock tracking with automatic stock deduction on sale",
      "Product and category management with soft delete and restore",
      "Supplier management linked to products",
      "Purchase orders with draft, received status and automatic stock-in",
      "Stock adjustment records with full history",
      "Sales dashboard with revenue charts and low-stock alerts",
      "Sales reports with date filtering and detailed sale history",
      "User management for administrators",
      "Printable receipts with customizable store details",
      "Local database backup and restore",
      "Fully offline operation with a local SQLite database",
    ],

    availability: {
      download: null,
      sourceCode: null,
      version: null,
      releaseDate: null,
    },

    preview: {
      type: "pos",
      image: "/images/applications/pos/dashboard.png",

      images: [
        {
          src: "/images/applications/pos/dashboard.png",
          alt: "SAN UX POS dashboard showing business performance and sales overview",
          title: "Business Dashboard",
        },
        {
          src: "/images/applications/pos/pos-billing.png",
          alt: "SAN UX POS billing interface with product search and shopping cart",
          title: "POS Billing",
        },
        {
          src: "/images/applications/pos/products.png",
          alt: "SAN UX POS product management screen",
          title: "Product Management",
        },
        {
          src: "/images/applications/pos/suppliers.png",
          alt: "SAN UX POS supplier management screen",
          title: "Supplier Management",
        },
        {
          src: "/images/applications/pos/sales-history.png",
          alt: "SAN UX POS sales history and transaction records",
          title: "Sales History",
        },
        {
          src: "/images/applications/pos/sales-reports.png",
          alt: "SAN UX POS sales reports and analytics",
          title: "Sales Reports",
        },
        {
          src: "/images/applications/pos/inventory-reports.png",
          alt: "SAN UX POS inventory reports and stock analytics",
          title: "Inventory Reports",
        },
      ],
    },

    seo: {
      title: "SAN UX POS | Free Desktop POS & Inventory Software",
      description:
        "SAN UX POS is a desktop point-of-sale and inventory management system built with Electron, React and Prisma for Windows 10 and Windows 11.",
    },
  },

  // Add future applications below this line.
];

export default applications;

const applications = [
  {
    id: "san-ux-pos",
    slug: "pos",
    name: "SAN UX POS",
    shortName: "POS",
    category: "Business Management",
    status: "Available",
    description:
      "A desktop point-of-sale application developed by SAN UX. Built with Electron and JavaScript for Windows 10 and Windows 11 users.",

    about:
      "SAN UX POS is a desktop point-of-sale project developed independently by SAN UX. The application is currently working and ready, with a public release being prepared. The plan is to publish it as free open-source software so users can access the application and its source code.",

    platform: ["Windows 10", "Windows 11"],
    technologies: ["Electron", "JavaScript"],
    license: "Free open-source release planned",

    features: [
      "Desktop application built with Electron and JavaScript",
      "Designed for Windows 10 and Windows 11",
      "Intended for free, open-source distribution",
      "Release information and setup instructions will be published here",
    ],

    availability: {
      download: null,
      sourceCode: null,
      version: null,
      releaseDate: null,
    },

    preview: {
      type: "pos",
      image: null,
    },

    seo: {
      title: "SAN UX POS | Free Desktop POS Software",
      description:
        "Discover SAN UX POS, a desktop point-of-sale application developed with Electron and JavaScript for Windows.",
    },
  },

  // Add future applications below this line.

  // Example:
  // {
  //   id: "san-ux-inventory",
  //   slug: "inventory",
  //   name: "SAN UX Inventory",
  //   shortName: "Inventory",
  //   category: "Business Management",
  //   status: "Coming soon",
  //   description: "An inventory management application.",
  //   about: "Detailed application description goes here.",
  //   platform: ["Windows 10", "Windows 11"],
  //   technologies: ["Electron", "JavaScript"],
  //   license: "Free",
  //   features: [
  //     "Inventory tracking",
  //     "Product management",
  //     "Stock reports",
  //   ],
  //   availability: {
  //     download: null,
  //     sourceCode: null,
  //     version: null,
  //     releaseDate: null,
  //   },
  //   preview: {
  //     type: "inventory",
  //     image: null,
  //   },
  //   seo: {
  //     title: "SAN UX Inventory",
  //     description: "Inventory management software by SAN UX.",
  //   },
  // },
];

export default applications;
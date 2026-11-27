/**
 * ==============================================================================
 * TechVault - Gaming Gear & PC Parts E-Commerce Platform
 * Shared Data Catalog & Global Site Configuration
 * ==============================================================================
 * This file serves as the centralized data source for all 15 pages of the project.
 * Teammates can edit the brand details, products, categories, branches, and FAQs
 * in this single file without touching multiple HTML documents.
 */

// Global Brand and Store Configuration
const SITE_CONFIG = {
  brandName: "TechVault",
  brandSubtitle: "Gaming Gear & PC Parts",
  tagline: "High-Performance PC Hardware & Esports Gear",
  logoImagePath: "assets/images/logo.png", // Path relative to root (index.html)
  logoLightImagePath: "assets/images/logo-light.png",
  subpageLogoImagePath: "../assets/images/logo.png", // Path relative to pages/
  subpageLogoLightImagePath: "../assets/images/logo-light.png",
  useImageLogo: true, // Set to false to switch to modern typography logo mark
  currency: "PKR",
  currencySymbol: "PKR ",
  freeShippingThreshold: 25000, // PKR 25,000
  supportPhone: "+92 (0) 42 3578 9911",
  supportEmail: "support@techvault.pk",
  supportHours: "Mon - Sat: 11:00 AM - 9:00 PM PKT",
  announcementText: "⚡ FLASH SALE: Up to 20% OFF on Gen-4 NVMe SSDs & Liquid Coolers • Free Express Nationwide Shipping over PKR 25,000",
  academicDisclaimer: "Product visuals and hardware brand marks are curated for university academic coursework showcase purposes."
};

// 3 Featured Hero Showcase Slides
const HERO_SLIDES = [
  {
    id: 1,
    tag: "Next-Gen Architecture",
    title: "Uncompromising Power for 4K Esports & Creation",
    description: "Equip your battlestation with factory-overclocked NVIDIA RTX 40-Series GPUs and AMD Ryzen 7000X3D processors. Thermally engineered for zero throttling.",
    ctaPrimaryText: "Explore GPU Lineup",
    ctaPrimaryLink: "pages/gpus.html",
    ctaSecondaryText: "Build Custom Rig",
    ctaSecondaryLink: "pages/pc-builder.html",
    badge: "Official Brand Warranty",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Memory Bandwidth", value: "716 GB/s" },
      { label: "Boost Clock", value: "2.55 GHz" },
      { label: "Warranty", value: "3 Years Official" }
    ]
  },
  {
    id: 2,
    tag: "Esports Precision",
    title: "Millisecond Dominance. Ultra-Lightweight Control.",
    description: "Experience optical-magnetic switches, 8000Hz polling rates, and tactile mechanical acoustic tuning crafted for tournament-level accuracy.",
    ctaPrimaryText: "Shop Peripherals",
    ctaPrimaryLink: "pages/peripherals.html",
    ctaSecondaryText: "View Keyboards",
    ctaSecondaryLink: "pages/peripherals.html",
    badge: "Esports Certified",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Polling Rate", value: "8,000 Hz" },
      { label: "Switch Lifespan", value: "100M Clicks" },
      { label: "Weight", value: "54 Grams" }
    ]
  },
  {
    id: 3,
    tag: "Custom Rig Builders",
    title: "Hand-Crafted Performance Systems, Stress-Tested.",
    description: "Precision cable management, custom closed-loop liquid cooling, and thermal paste application with 24-hour AIDA64 stress certification.",
    ctaPrimaryText: "Configure Your Rig",
    ctaPrimaryLink: "pages/pc-builder.html",
    ctaSecondaryText: "View Completed Builds",
    ctaSecondaryLink: "pages/about.html",
    badge: "Turnkey Ready",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Stress Test", value: "24-Hr Certified" },
      { label: "Cable Route", value: "Custom Sleeved" },
      { label: "Labor Warranty", value: "Lifetime Support" }
    ]
  }
];

// Weekly Flash Deal Configuration
const FLASH_DEAL = {
  id: "deal-01",
  productId: 1, // Points to RTX 4080 Super
  title: "Flagship Weekend Flash Deal",
  subtitle: "Limited Allocation • Direct Distribution Import",
  productName: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
  category: "Graphics Cards",
  originalPrice: 325000,
  dealPrice: 289999,
  savings: 35001,
  discountPercentage: 11,
  rating: 4.9,
  reviewsCount: 142,
  image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
  unitsTotal: 30,
  unitsClaimed: 24, // 80% claimed
  specs: [
    "16GB GDDR6X 256-Bit VRAM",
    "Ada Lovelace 4nm Architecture",
    "Triple Axial-Tech Fan Cooling",
    "Dual BIOS (Quiet & Performance)"
  ],
  // Countdown ends 48 hours from today
  hoursRemaining: 47,
  minutesRemaining: 59,
  secondsRemaining: 45
};

// Main Product Catalog (8 Realistic PC Parts & Gaming Gear Items)
const PRODUCTS = [
  {
    id: 1,
    name: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
    brand: "ASUS ROG Strix",
    category: "components",
    categoryLabel: "Graphics Cards",
    price: 289999,
    originalPrice: 325000,
    rating: 4.9,
    reviewsCount: 142,
    badge: "Sale -11%",
    badgeType: "sale",
    inStock: true,
    stockCount: 6,
    sku: "CR-GPU-4080S-16G",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
    specs: ["16GB GDDR6X", "DLSS 3.5 & Frame Gen", "Triple Fan Axial Cooling", "PCIe 4.0 x16"],
    description: "The ultimate 4K high-framerate GPU engineered with cast alloy shroud, reinforced frame, and vapor chamber cooling for sustained boost clocks."
  },
  {
    id: 2,
    name: "AMD Ryzen 7 7800X3D Desktop Gaming Processor",
    brand: "AMD",
    category: "components",
    categoryLabel: "Processors",
    price: 114500,
    originalPrice: 128000,
    rating: 5.0,
    reviewsCount: 218,
    badge: "Top Seller",
    badgeType: "top",
    inStock: true,
    stockCount: 14,
    sku: "CR-CPU-R7-7800X3D",
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
    specs: ["8 Cores / 16 Threads", "96MB 3D V-Cache", "5.0 GHz Max Boost", "AM5 Socket / 120W TDP"],
    description: "The world's premier pure gaming processor with 3D V-Cache architecture delivering incredible frametimes and ultra-low power consumption."
  },
  {
    id: 3,
    name: "Apex Pro TKL Wireless Mechanical Gaming Keyboard",
    brand: "SteelSeries",
    category: "peripherals",
    categoryLabel: "Keyboards",
    price: 68500,
    originalPrice: 75000,
    rating: 4.8,
    reviewsCount: 96,
    badge: "Staff Pick",
    badgeType: "featured",
    inStock: true,
    stockCount: 9,
    sku: "CR-KB-APEX-TKL",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
    specs: ["OmniPoint 2.0 Adjustable Actuation", "OLED Smart Display", "Aircraft Grade Aluminum", "Quantum 2.0 Dual Wireless"],
    description: "Adjust key sensitivity down to 0.1mm for lightning reactions. Features Rapid Trigger, custom per-key RGB, and PBT double-shot keycaps."
  },
  {
    id: 4,
    name: "Razer DeathAdder V3 Pro Ultra-Lightweight Mouse",
    brand: "Razer",
    category: "peripherals",
    categoryLabel: "Mice",
    price: 38900,
    originalPrice: 43500,
    rating: 4.9,
    reviewsCount: 164,
    badge: "Esports Choice",
    badgeType: "top",
    inStock: true,
    stockCount: 18,
    sku: "CR-MS-DAV3-PRO",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    specs: ["63 Grams Ultra-Light", "Focus Pro 30K Optical Sensor", "Gen-3 Optical Switches", "90 Hours Battery Life"],
    description: "Refined ergonomic form factor favored by international esports professionals. Zero smoothing, zero acceleration, and instantaneous tactile response."
  },
  {
    id: 5,
    name: "Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 SSD",
    brand: "Samsung",
    category: "components",
    categoryLabel: "Storage",
    price: 48900,
    originalPrice: 56000,
    rating: 4.9,
    reviewsCount: 310,
    badge: "Sale -13%",
    badgeType: "sale",
    inStock: true,
    stockCount: 22,
    sku: "CR-SSD-990P-2TB",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
    specs: ["7,450 MB/s Read Speed", "6,900 MB/s Write Speed", "Samsung V-NAND TLC", "Nickel-Coated Controller"],
    description: "Maximize your PCIe 4.0 bandwidth with industry-leading read speeds, blazing thermal control, and PlayStation 5 & high-end PC compatibility."
  },
  {
    id: 6,
    name: "ASUS ROG Swift OLED PG27AQDM 27\" 240Hz Gaming Monitor",
    brand: "ASUS ROG",
    category: "displays",
    categoryLabel: "Monitors",
    price: 245000,
    originalPrice: 275000,
    rating: 4.8,
    reviewsCount: 82,
    badge: "OLED Flagship",
    badgeType: "featured",
    inStock: true,
    stockCount: 4,
    sku: "CR-MON-PG27-OLED",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    specs: ["2560 x 1440 QHD OLED", "240Hz Refresh Rate", "0.03ms (GTG) Response", "99% DCI-P3 Color Gamut"],
    description: "Near-instantaneous response times with infinite contrast ratio and deep blacks. Custom heatsink design reduces burn-in risk significantly."
  },
  {
    id: 7,
    name: "NZXT Kraken Elite 360 RGB AIO Liquid CPU Cooler",
    brand: "NZXT",
    category: "components",
    categoryLabel: "Cooling",
    price: 64500,
    originalPrice: 72000,
    rating: 4.7,
    reviewsCount: 65,
    badge: "RGB Custom",
    badgeType: "new",
    inStock: true,
    stockCount: 7,
    sku: "CR-CLR-KRK-360",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80",
    specs: ["360mm Aluminum Radiator", "2.36\" Wide-Angle LCD Screen", "Asetek 7th Gen Pump", "3x F120 RGB Core Fans"],
    description: "Keep high-TDP multi-core CPUs ice-cold while displaying custom real-time temperature telemetry or custom GIFs on the brilliant pump LCD."
  },
  {
    id: 8,
    name: "Corsair RM850x Shift 80+ Gold Fully Modular ATX Power Supply",
    brand: "Corsair",
    category: "components",
    categoryLabel: "Power Supplies",
    price: 41500,
    originalPrice: 47000,
    rating: 4.9,
    reviewsCount: 114,
    badge: "ATX 3.0 Ready",
    badgeType: "new",
    inStock: true,
    stockCount: 11,
    sku: "CR-PSU-RM850X-SHFT",
    image: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80",
    specs: ["850W 80-PLUS Gold Certified", "Revolutionary Side Cable Interface", "PCIe 5.0 12VHPWR Included", "10-Year Corsair Warranty"],
    description: "Side-mounted modular cable connectors allow effortless cable management and cleaner interior airflow in contemporary mid-tower cases."
  }
];

// Interactive Hardware Bundle Builder Items
const BUNDLE_ITEMS = [
  {
    id: "bundle-gpu",
    productId: 1,
    name: "NVIDIA RTX 4080 Super 16GB OC Edition",
    role: "Graphics Accelerator",
    price: 289999,
    defaultSelected: true,
    specsSummary: "16GB GDDR6X • DLSS 3.5"
  },
  {
    id: "bundle-cpu",
    productId: 2,
    name: "AMD Ryzen 7 7800X3D Desktop Processor",
    role: "Core Gaming CPU",
    price: 114500,
    defaultSelected: true,
    specsSummary: "8 Cores • 96MB 3D V-Cache"
  },
  {
    id: "bundle-kb",
    productId: 3,
    name: "Apex Pro TKL Wireless Mechanical Keyboard",
    role: "Esports Keyboard",
    price: 68500,
    defaultSelected: true,
    specsSummary: "OmniPoint 2.0 • Rapid Trigger"
  },
  {
    id: "bundle-mouse",
    productId: 4,
    name: "Razer DeathAdder V3 Pro Ultra-Lightweight Mouse",
    role: "Precision Mouse",
    price: 38900,
    defaultSelected: false,
    specsSummary: "63g • 30K Optical Sensor"
  }
];

// Nationwide Store Locations
const STORE_BRANCHES = [
  {
    id: "islamabad",
    name: "TechVault Blue Area Flagship",
    shortName: "Islamabad — Blue Area Flagship",
    city: "Islamabad",
    area: "Blue Area",
    address: "Unit 3-5, Beverly Centre, Jinnah Avenue, Blue Area, Islamabad",
    phone: "+92 (0) 51 280 4455",
    email: "islamabad@techvault.pk",
    hours: "Mon - Sat: 11:00 AM - 10:00 PM PKT",
    openHour: 11,
    closeHour: 22,
    turnaround: "Same-Day Diagnostics & Express RMA Hub",
    leadTechnician: "Hamza Tariq (Lead Systems Architect)",
    benchmarkingBenches: "4x Open-Air Thermocouple Benches",
    features: [
      "Custom Watercooling Cleanroom",
      "Esports 540Hz Rig Testing Lab",
      "Direct RMA Replacement Hub",
      "Clean Cable Routing & Sleeving Bar"
    ],
    mapQuery: "Beverly Centre, Blue Area, Islamabad"
  },
  {
    id: "lahore",
    name: "TechVault Gulberg Studio",
    shortName: "Lahore — Gulberg Studio",
    city: "Lahore",
    area: "Gulberg III",
    address: "Shop 14-18, Ground Floor, Hafeez Center, Main Boulevard, Gulberg III, Lahore",
    phone: "+92 (0) 42 3578 9911",
    email: "lahore@techvault.pk",
    hours: "Mon - Sat: 11:30 AM - 9:30 PM PKT",
    openHour: 11.5,
    closeHour: 21.5,
    turnaround: "24-Hour Stress Testing & Liquid Cooling Lab",
    leadTechnician: "Zubair Ahmed (Thermal Engineering Specialist)",
    benchmarkingBenches: "6x Custom Loop Test Stations",
    features: [
      "Acoustic Noise Floor Chamber",
      "High-TDP Thermal Chamber",
      "Official Distributor Warranty Desk",
      "Workstation Consultation Lounge"
    ],
    mapQuery: "Hafeez Center, Gulberg III, Lahore"
  },
  {
    id: "karachi",
    name: "TechVault Clifton Tech Hub",
    shortName: "Karachi — Clifton Tech Hub",
    city: "Karachi",
    area: "Clifton",
    address: "Ground Level, Block 4, Clifton / Techno City Hub, Karachi",
    phone: "+92 (0) 21 3241 8822",
    email: "karachi@techvault.pk",
    hours: "Mon - Sat: 11:00 AM - 9:00 PM PKT",
    openHour: 11,
    closeHour: 21,
    turnaround: "Enterprise Multi-GPU & AI Workstation Center",
    leadTechnician: "Bilal Farooq (Hardware Diagnostics Engineer)",
    benchmarkingBenches: "4x High-TDP Server & Multi-GPU Racks",
    features: [
      "Enterprise Multi-GPU Rig Lab",
      "GPU Thermal Pad & Paste Repasting",
      "Same-Day Karachi Express Dispatch",
      "RMA Quick Swap Locker"
    ],
    mapQuery: "Block 4, Clifton, Karachi"
  }
];

// Frequently Asked Questions
const FAQS = [
  {
    id: "faq-shipping",
    question: "How long does shipping take across Pakistan, and are high-end hardware shipments fully insured?",
    answer: "We partner with TCS Express and Leopard Courier with 100% full transit insurance against damage or loss. Orders delivered to Islamabad, Rawalpindi, Lahore, and Karachi arrive within 24 to 48 hours. Other cities nationwide are fulfilled in 2 to 4 business days. All PC builds and hardware orders over PKR 25,000 enjoy complimentary express shipping in heavy-duty reinforced packaging with internal antistatic expanding foam protection."
  },
  {
    id: "faq-assembly",
    question: "What does your custom PC assembly, cable management, and stress-testing protocol entail?",
    answer: "Every custom rig built by TechVault undergoes a rigorous 24-hour validation protocol. Our certified hardware technicians assemble your chosen components with millimeter-precision custom velcro/zip cable channeling, flash the latest stable motherboard BIOS, enable optimized EXPO/XMP memory profiles, and run a consecutive 12-hour AIDA64 CPU stability loop paired with a 12-hour 3DMark TimeSpy / FurMark GPU thermal load burn-in. You receive a verified thermal certificate and FPS telemetry chart inside your package."
  },
  {
    id: "faq-warranty",
    question: "How do warranty claims and RMA replacements work across your Islamabad, Lahore, and Karachi hubs?",
    answer: "You can verify your coverage instantly on our Contact page using our Serial Number Checker. If hardware issues arise, simply bring your component to any of our 3 experience centers in Islamabad (Blue Area), Lahore (Gulberg), or Karachi (Clifton) for same-day triage, or ship it to us via insured courier. Our direct distributor integration with ASUS, MSI, AMD, Intel, and Corsair means you bypass months of overseas RMA turnaround for local replacements within 3 to 5 business days."
  },
  {
    id: "faq-returns",
    question: "What is your return and exchange policy for opened vs. sealed hardware components?",
    answer: "TechVault offers a 7-day hassle-free return or exchange window on all brand-new, factory-sealed components with intact serial barcode seals. If any component arrives dead-on-arrival (DOA) or damaged in transit, report it to our RMA desk within 48 hours for immediate advance replacement before the courier retrieves the original item."
  },
  {
    id: "faq-authenticity",
    question: "How does TechVault guarantee 100% component authenticity and distributor warranty seals?",
    answer: "Yes, 100%. TechVault sources directly from authorized official distributor channels across Pakistan (ASUS, MSI, AMD, Intel, Corsair, Razer, and Samsung). Every single component ships with original manufacturer serial hologram seals intact and official local distributor warranty cards registered in our national serial database."
  }
];

// Verified Serial Numbers Database (For Warranty Lookup feature in pages/contact.html)
const WARRANTY_DATABASE = [
  {
    serialNumber: "SN-RTX4080-991",
    product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
    category: "Graphics Cards",
    purchaseDate: "2024-05-10",
    warrantyPeriod: "3 Years Official Distributor Warranty",
    warrantyYears: 3,
    status: "Active",
    expiresOn: "2027-05-09",
    distributor: "Authorized Pak Distributor (ASUS/MSI)",
    customer: "Saad R. (Islamabad)"
  },
  {
    serialNumber: "SN-KB75-402",
    product: "Apex Pro TKL Wireless Mechanical Keyboard (OmniPoint 2.0)",
    category: "Peripherals",
    purchaseDate: "2024-02-14",
    warrantyPeriod: "2 Years Official Distributor Warranty",
    warrantyYears: 2,
    status: "Active",
    expiresOn: "2026-02-13",
    distributor: "Direct TechVault Channel Warranty",
    customer: "Zain M. (Lahore)"
  },
  {
    serialNumber: "SN-RYZEN7-780",
    product: "AMD Ryzen 7 7800X3D 8-Core Desktop Gaming Processor",
    category: "Processors",
    purchaseDate: "2024-07-22",
    warrantyPeriod: "3 Years Official Distributor Warranty",
    warrantyYears: 3,
    status: "Active",
    expiresOn: "2027-07-21",
    distributor: "Official AMD Regional Partner",
    customer: "Ahmed K. (Karachi)"
  },
  {
    serialNumber: "SN-OLED27-144",
    product: "ROG Swift PG27AQDM 27\" 240Hz 0.03ms OLED Gaming Monitor",
    category: "Gaming Monitors",
    purchaseDate: "2024-03-01",
    warrantyPeriod: "3 Years Official Distributor Warranty",
    warrantyYears: 3,
    status: "Active",
    expiresOn: "2027-02-28",
    distributor: "Official ASUS Pakistan Channel",
    customer: "Daniyal H. (Islamabad)"
  },
  {
    serialNumber: "TV-4080S-89102-PK",
    product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
    category: "Graphics Cards",
    purchaseDate: "2024-04-12",
    warrantyPeriod: "3 Years Official Distributor Warranty",
    warrantyYears: 3,
    status: "Active",
    expiresOn: "2027-04-11",
    distributor: "Official Local Distributor",
    customer: "Saad R."
  },
  {
    serialNumber: "CR-4080S-89102-PK",
    product: "NVIDIA GeForce RTX 4080 Super 16GB OC Edition",
    category: "Graphics Cards",
    purchaseDate: "2024-04-12",
    warrantyPeriod: "3 Years Official Distributor Warranty",
    warrantyYears: 3,
    status: "Active",
    expiresOn: "2027-04-11",
    distributor: "Official Local Distributor",
    customer: "Saad R."
  }
];

// University Web Development Project Team Details
const PROJECT_TEAM = [
  { role: "Member 1 (Current Lead)", contribution: "Shared Design System, Style Architecture, Brand Assets & index.html Homepage Lead" },
  { role: "Member 2", contribution: "Component Pages: GPUs (gpus.html) & Processors (processors.html)" },
  { role: "Member 3", contribution: "Peripherals (peripherals.html) & Gaming Displays (monitors.html)" },
  { role: "Member 4", contribution: "Interactive Custom PC Builder (pc-builder.html) & Cart Checkout Flow" },
  { role: "Member 5", contribution: "Brand Story (about.html), Warranty Verification & Support (contact.html)" }
];

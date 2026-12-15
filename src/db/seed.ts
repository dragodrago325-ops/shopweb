import { db } from "@/db";
import {
  categories,
  messages,
  orderItems,
  orders,
  products,
  repairRequests,
  services,
  type ProductSpec,
} from "@/db/schema";

const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=760&w=1100`;

const IMG = {
  laptopA: photo(10352379),
  laptopB: photo(6053286),
  laptopC: photo(5904064),
  desktopA: photo(30469973),
  desktopB: photo(7858742),
  desktopC: photo(13071304),
  desktopD: photo(9794458),
  gpuA: photo(6704937),
  gpuB: photo(34552803),
  gpuC: photo(34027172),
  monitorA: photo(20648391),
  monitorB: photo(7172661),
  monitorC: photo(17840843),
  keyboardA: photo(37099672),
  workspaceA: photo(6193389),
  workspaceB: photo(4990471),
  headsetA: photo(10670819),
  headsetB: photo(32151782),
  routerA: photo(28348054),
  routerB: photo(29711663),
  switchA: photo(2881227),
  cables: photo(13963756),
  repairA: photo(9242898),
  repairB: photo(12741856),
  repairC: photo(9242270),
  repairD: photo(9241780),
};

export const HERO_IMAGE = IMG.desktopB;
export const WORKSHOP_IMAGE = IMG.repairB;
export const BENCH_IMAGE = IMG.repairA;

const categoryRows = [
  {
    slug: "laptops",
    name: "Laptops",
    tagline: "Everyday, creator and gaming portables",
    icon: "💻",
    imageUrl: IMG.laptopA,
    sortOrder: 1,
  },
  {
    slug: "desktops",
    name: "Desktop PCs",
    tagline: "Custom builds, office rigs and workstations",
    icon: "🖥️",
    imageUrl: IMG.desktopA,
    sortOrder: 2,
  },
  {
    slug: "components",
    name: "Components",
    tagline: "GPUs, memory, storage and power",
    icon: "🧩",
    imageUrl: IMG.gpuA,
    sortOrder: 3,
  },
  {
    slug: "monitors",
    name: "Monitors",
    tagline: "High refresh gaming and colour-accurate panels",
    icon: "🖼️",
    imageUrl: IMG.monitorA,
    sortOrder: 4,
  },
  {
    slug: "peripherals",
    name: "Peripherals",
    tagline: "Keyboards, mice, headsets and desk gear",
    icon: "⌨️",
    imageUrl: IMG.keyboardA,
    sortOrder: 5,
  },
  {
    slug: "networking",
    name: "Networking",
    tagline: "Routers, switches and cabling",
    icon: "📶",
    imageUrl: IMG.routerA,
    sortOrder: 6,
  },
];

type SeedProduct = {
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  priceCents: number;
  compareAtCents?: number;
  stock: number;
  condition?: string;
  badge?: string;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  highlights: string[];
  imageUrl: string;
  featured?: boolean;
  rating?: number;
};

const productRows: SeedProduct[] = [
  {
    slug: "asus-rog-strix-g16-rtx-4060",
    name: "ASUS ROG Strix G16 (2025)",
    brand: "ASUS",
    categorySlug: "laptops",
    priceCents: 144900,
    compareAtCents: 159900,
    stock: 8,
    badge: "Best seller",
    shortDescription:
      "16\" 165Hz gaming laptop with Core i7-13650HX and RTX 4060 graphics — tuned and benchmark-tested in store.",
    description:
      "The Strix G16 is our most requested gaming laptop. It pairs a 14-core Intel Core i7 with an RTX 4060 at 140W, so modern titles run smooth at QHD. Every unit we sell is unboxed, BIOS-updated, benchmarked and stress-tested on our bench before it leaves the shop, and it includes a free 12-month in-store service plan.",
    specs: [
      { label: "Processor", value: "Intel Core i7-13650HX (14 cores, 20 threads)" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 4060 8GB GDDR6, 140W" },
      { label: "Memory", value: "16GB DDR5-5600 (2 x SODIMM, upgradeable)" },
      { label: "Storage", value: "1TB PCIe Gen4 NVMe SSD" },
      { label: "Display", value: '16" QHD+ 165Hz, 100% DCI-P3' },
      { label: "Keyboard", value: "Per-key RGB, 1.9mm travel" },
      { label: "Ports", value: "2 x USB-C, 2 x USB-A, HDMI 2.1, RJ45, 3.5mm" },
      { label: "Warranty", value: "24 months manufacturer + 12 months in-store" },
    ],
    highlights: [
      "Free RAM/SSD upgrade fitting in store",
      "Thermal repaste available at a discounted rate",
      "Benchmarked and stress-tested before pickup",
    ],
    imageUrl: IMG.laptopC,
    featured: true,
    rating: 48,
  },
  {
    slug: "macbook-air-13-m3",
    name: "Apple MacBook Air 13\" (M3)",
    brand: "Apple",
    categorySlug: "laptops",
    priceCents: 109900,
    compareAtCents: 119900,
    stock: 12,
    badge: "Student favourite",
    shortDescription:
      "Silent, fanless and 18-hour battery. The best all-round laptop for study, office and creative work.",
    description:
      "The M3 MacBook Air is the laptop we recommend to most people who ask for something fast, light and dependable. It handles 4K editing, dozens of browser tabs and all-day battery without a fan. We set up macOS, migrate your data from your old machine and install the essentials at no extra cost.",
    specs: [
      { label: "Chip", value: "Apple M3, 8-core CPU / 10-core GPU" },
      { label: "Memory", value: "16GB unified memory" },
      { label: "Storage", value: "512GB SSD" },
      { label: "Display", value: '13.6" Liquid Retina, 500 nits' },
      { label: "Battery", value: "Up to 18 hours video playback" },
      { label: "Weight", value: "1.24 kg" },
      { label: "Ports", value: "2 x Thunderbolt / USB-4, MagSafe 3, 3.5mm" },
      { label: "Warranty", value: "12 months Apple + free data migration" },
    ],
    highlights: [
      "Free macOS setup and data migration",
      "Trade-in valuation for your old laptop",
      "MagSafe charger included",
    ],
    imageUrl: IMG.laptopA,
    featured: true,
    rating: 49,
  },
  {
    slug: "lenovo-thinkpad-e14-gen-6",
    name: "Lenovo ThinkPad E14 Gen 6",
    brand: "Lenovo",
    categorySlug: "laptops",
    priceCents: 84900,
    stock: 15,
    condition: "New",
    shortDescription:
      "Business-grade 14\" laptop with a spill-resistant keyboard and 3-year on-site warranty.",
    description:
      "Built for work that travels. The ThinkPad E14 gives you a Ryzen 5, 16GB of RAM and the best keyboard in the business, plus a spill-resistant deck and dTPM security. We supply these to offices across the city and pre-configure them to your domain or cloud setup.",
    specs: [
      { label: "Processor", value: "AMD Ryzen 5 7535U (6 cores)" },
      { label: "Graphics", value: "AMD Radeon 660M integrated" },
      { label: "Memory", value: "16GB DDR5-4800" },
      { label: "Storage", value: "512GB NVMe SSD" },
      { label: "Display", value: '14" WUXGA IPS, 300 nits, anti-glare' },
      { label: "Security", value: "dTPM 2.0, camera shutter, fingerprint" },
      { label: "Ports", value: "USB-C, 2 x USB-A, HDMI, RJ45" },
      { label: "Warranty", value: "36 months on-site" },
    ],
    highlights: [
      "Volume pricing for offices and schools",
      "Free imaging and app deployment",
      "Next-business-day on-site warranty",
    ],
    imageUrl: IMG.laptopB,
    rating: 46,
  },
  {
    slug: "hp-victus-15-gaming",
    name: "HP Victus 15 Gaming",
    brand: "HP",
    categorySlug: "laptops",
    priceCents: 69900,
    compareAtCents: 79900,
    stock: 6,
    badge: "Save $100",
    shortDescription:
      "Entry gaming laptop with RTX 3050 and a 144Hz panel — the cheapest way into modern gaming.",
    description:
      "A budget gaming laptop that still punches above its price. The Victus 15 runs esports titles at well over 144fps and AAA games at medium-high settings. Perfect first gaming laptop, and we can add a second stick of RAM in store to unlock more performance.",
    specs: [
      { label: "Processor", value: "Intel Core i5-12450H" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 3050 6GB" },
      { label: "Memory", value: "8GB DDR4 (upgradeable)" },
      { label: "Storage", value: "512GB NVMe SSD" },
      { label: "Display", value: '15.6" FHD 144Hz' },
      { label: "Warranty", value: "12 months" },
    ],
    highlights: ["Discounted RAM upgrade with purchase", "Free game-ready driver setup"],
    imageUrl: IMG.laptopC,
    rating: 44,
  },
  {
    slug: "dell-optiplex-7070-refurbished",
    name: "Dell OptiPlex 7070 SFF (Refurbished)",
    brand: "Dell",
    categorySlug: "desktops",
    priceCents: 28900,
    compareAtCents: 39900,
    stock: 18,
    condition: "Refurbished",
    badge: "Certified refurb",
    shortDescription:
      "Grade-A refurbished small-form-factor PC — ideal first computer, office desk or point-of-sale terminal.",
    description:
      "Every refurbished machine on our shelf has been stripped down, cleaned, thermal-pasted, tested for 24 hours and reloaded with a fresh licensed Windows 11 install. This OptiPlex is a workhorse: quiet, compact and cheap to run. Comes with our own 6-month warranty.",
    specs: [
      { label: "Processor", value: "Intel Core i5-9500 (6 cores)" },
      { label: "Memory", value: "16GB DDR4" },
      { label: "Storage", value: "512GB NVMe SSD" },
      { label: "Graphics", value: "Intel UHD 630" },
      { label: "Operating system", value: "Windows 11 Pro (licensed)" },
      { label: "Ports", value: "6 x USB-A, 2 x DP, RJ45" },
      { label: "Condition", value: "Grade A — minor cosmetic marks only" },
      { label: "Warranty", value: "6 months in-store" },
    ],
    highlights: ["24-hour burn-in test", "Fresh Windows 11 Pro install", "Keyboard and mouse bundled"],
    imageUrl: IMG.desktopC,
    featured: true,
    rating: 46,
  },
  {
    slug: "novaforge-vortex-rtx-4070-gaming-pc",
    name: "NovaForge Vortex RTX 4070 Gaming PC",
    brand: "NovaForge",
    categorySlug: "desktops",
    priceCents: 179900,
    compareAtCents: 199900,
    stock: 5,
    condition: "New",
    badge: "Built in store",
    shortDescription:
      "Our own hand-built QHD gaming rig — Ryzen 7 7800X3D, RTX 4070 SUPER and a 360mm AIO, built and stress-tested on the bench.",
    description:
      "The Vortex is the build we put together most often for customers who want QHD gaming without compromising. Every cable is routed and combed, fan curves are tuned for silence at idle, and the machine is benchmarked for two hours before you collect it. Pick your case lighting colour — we set it up for free.",
    specs: [
      { label: "Processor", value: "AMD Ryzen 7 7800X3D (8 cores, 96MB 3D V-Cache)" },
      { label: "Graphics", value: "NVIDIA GeForce RTX 4070 SUPER 12GB" },
      { label: "Memory", value: "32GB DDR5-6000 CL30 (2 x 16GB)" },
      { label: "Storage", value: "2TB PCIe Gen4 NVMe SSD" },
      { label: "Motherboard", value: "B650 ATX with WiFi 6E" },
      { label: "Cooling", value: "360mm AIO liquid + 3 x ARGB case fans" },
      { label: "Power supply", value: "850W 80+ Gold modular" },
      { label: "Warranty", value: "36 months parts and labour" },
    ],
    highlights: [
      "Hand-assembled and cable-managed in store",
      "2-hour stability and thermal test",
      "Free lifetime build support",
    ],
    imageUrl: IMG.desktopA,
    featured: true,
    rating: 50,
  },
  {
    slug: "novaforge-office-pro-i5",
    name: "NovaForge Office Pro i5 Desktop",
    brand: "NovaForge",
    categorySlug: "desktops",
    priceCents: 54900,
    stock: 10,
    shortDescription:
      "Quiet, tidy small-office desktop for accounts, reception and study desks. Set up and ready to go.",
    description:
      "A no-nonsense desktop for everyday work. Fast NVMe storage, enough RAM for heavy spreadsheets and a compact case that fits under a reception desk. Supplied with Windows 11 Pro and Office Home pre-installed, or we can image it with your business software.",
    specs: [
      { label: "Processor", value: "Intel Core i5-14400 (10 cores)" },
      { label: "Memory", value: "16GB DDR5" },
      { label: "Storage", value: "512GB NVMe SSD" },
      { label: "Graphics", value: "Intel UHD 730" },
      { label: "Case", value: "Compact mATX, quiet 120mm fans" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Business imaging available", "Next-day replacement unit for offices"],
    imageUrl: IMG.desktopB,
    rating: 45,
  },
  {
    slug: "creator-studio-ryzen-9-workstation",
    name: "Creator Studio Ryzen 9 Workstation",
    brand: "NovaForge",
    categorySlug: "desktops",
    priceCents: 229900,
    stock: 3,
    badge: "Pro pick",
    shortDescription:
      "16-core workstation with 64GB ECC-class memory for 4K editing, CAD and 3D rendering.",
    description:
      "For editors, architects and 3D artists who are done waiting on renders. The Creator Studio pairs a 16-core Ryzen 9 with 64GB of memory, a 2TB Gen4 scratch drive and a quiet workstation airflow design. We benchmark it against your actual project files before handover.",
    specs: [
      { label: "Processor", value: "AMD Ryzen 9 7950X (16 cores, 32 threads)" },
      { label: "Graphics", value: "NVIDIA RTX 4070 Ti SUPER 16GB" },
      { label: "Memory", value: "64GB DDR5-5600" },
      { label: "Storage", value: "2TB Gen4 NVMe + 4TB HDD archive" },
      { label: "Cooling", value: "280mm AIO, sound-dampened case" },
      { label: "Warranty", value: "36 months parts and labour" },
    ],
    highlights: ["On-site setup and project benchmark", "Priority workshop support"],
    imageUrl: IMG.desktopD,
    rating: 49,
  },
  {
    slug: "nvidia-rtx-4070-super-12gb",
    name: "NVIDIA GeForce RTX 4070 SUPER 12GB",
    brand: "NVIDIA",
    categorySlug: "components",
    priceCents: 59900,
    compareAtCents: 64900,
    stock: 7,
    badge: "Save $50",
    shortDescription:
      "Triple-fan QHD gaming graphics card with DLSS 3.5 — instalment and fitting available.",
    description:
      "The sweet spot for 1440p gaming. We fit it in store, check your power supply headroom, run a stability test and clean up your drivers. If your PSU can't handle it, we'll tell you before you spend the money.",
    specs: [
      { label: "Memory", value: "12GB GDDR6X" },
      { label: "Boost clock", value: "2.48 GHz" },
      { label: "Interface", value: "PCIe 4.0 x16" },
      { label: "Power", value: "220W TDP, 700W PSU recommended" },
      { label: "Outputs", value: "3 x DP 1.4a, 1 x HDMI 2.1" },
      { label: "Warranty", value: "36 months" },
    ],
    highlights: ["In-store fitting and driver cleanup", "PSU headroom check included"],
    imageUrl: IMG.gpuB,
    featured: true,
    rating: 48,
  },
  {
    slug: "amd-radeon-rx-7800-xt-16gb",
    name: "AMD Radeon RX 7800 XT 16GB",
    brand: "AMD",
    categorySlug: "components",
    priceCents: 51900,
    stock: 5,
    shortDescription: "16GB of memory for high-texture QHD gaming and content work, excellent value per frame.",
    description:
      "Plenty of VRAM and strong raster performance for the money. Great for 1440p high-refresh gaming, and a good match for Linux users. Includes in-store fitting and a full thermal check of the case.",
    specs: [
      { label: "Memory", value: "16GB GDDR6" },
      { label: "Boost clock", value: "2.43 GHz" },
      { label: "Interface", value: "PCIe 4.0 x16" },
      { label: "Power", value: "263W TDP, 750W PSU recommended" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Free fitting with any build", "Thermal check included"],
    imageUrl: IMG.gpuC,
    rating: 46,
  },
  {
    slug: "corsair-rm850e-power-supply",
    name: "Corsair RM850e 850W 80+ Gold",
    brand: "Corsair",
    categorySlug: "components",
    priceCents: 12400,
    compareAtCents: 14900,
    stock: 9,
    shortDescription: "Fully modular, near-silent 850W power supply with a 10-year warranty.",
    description:
      "A power supply is the part people regret cheaping out on. The RM850e is fully modular, 80+ Gold and quiet at load, with enough headroom for a modern GPU. We supply and fit, and we'll test your existing rails before recommending a replacement.",
    specs: [
      { label: "Wattage", value: "850W continuous" },
      { label: "Efficiency", value: "80+ Gold, Cybenetics Platinum noise" },
      { label: "Cabling", value: "Fully modular, black flat cables" },
      { label: "Warranty", value: "10 years" },
    ],
    highlights: ["Free PSU health test", "Fitting available same day"],
    imageUrl: IMG.cables,
    rating: 47,
  },
  {
    slug: "kingston-fury-beast-32gb-ddr5-6000",
    name: "Kingston Fury Beast 32GB DDR5-6000",
    brand: "Kingston",
    categorySlug: "components",
    priceCents: 10900,
    compareAtCents: 12900,
    stock: 24,
    badge: "Bundle deal",
    shortDescription: "2 x 16GB DDR5 kit with EXPO/XMP profiles — the single best upgrade for a sluggish PC.",
    description:
      "If your machine stutters with a dozen browser tabs open, memory is usually the answer. This 32GB kit is what we fit most often. Buy it with a fitting service and we'll install it, run MemTest for 30 minutes and enable the correct profile in BIOS.",
    specs: [
      { label: "Capacity", value: "32GB (2 x 16GB)" },
      { label: "Speed", value: "DDR5-6000 CL36" },
      { label: "Profiles", value: "Intel XMP 3.0 and AMD EXPO" },
      { label: "Warranty", value: "Limited lifetime" },
    ],
    highlights: ["MemTest verification with fitting", "Lifetime warranty"],
    imageUrl: IMG.gpuA,
    rating: 49,
  },
  {
    slug: "samsung-990-pro-2tb-nvme-ssd",
    name: "Samsung 990 PRO 2TB NVMe SSD",
    brand: "Samsung",
    categorySlug: "components",
    priceCents: 16900,
    compareAtCents: 19900,
    stock: 20,
    badge: "Save $30",
    shortDescription: "Up to 7,450 MB/s reads. The upgrade that makes an old laptop feel new.",
    description:
      "Storage upgrades are our most popular workshop job. We clone your existing installation across so nothing is lost, then test thermals and speeds before handing the machine back. This drive is fast enough for 8K video editing and huge game libraries.",
    specs: [
      { label: "Capacity", value: "2TB" },
      { label: "Interface", value: "PCIe 4.0 x4 NVMe 2.0" },
      { label: "Sequential read", value: "Up to 7,450 MB/s" },
      { label: "Sequential write", value: "Up to 6,900 MB/s" },
      { label: "Endurance", value: "1,200 TBW" },
      { label: "Warranty", value: "5 years" },
    ],
    highlights: ["Free data cloning with fitting", "Heatsink installation available"],
    imageUrl: IMG.desktopB,
    featured: true,
    rating: 49,
  },
  {
    slug: "lg-ultragear-27-240hz-qhd",
    name: "LG UltraGear 27\" 240Hz QHD",
    brand: "LG",
    categorySlug: "monitors",
    priceCents: 39900,
    compareAtCents: 44900,
    stock: 8,
    shortDescription: "Fast IPS, 1ms response and HDR400 — the monitor we pair with every gaming build.",
    description:
      "A 240Hz QHD panel is the sweet spot for competitive shooters without dropping to 1080p. We calibrate brightness and colour, set up the correct refresh rate in Windows and check for dead pixels before you take it home.",
    specs: [
      { label: "Panel", value: '27" Fast IPS, QHD 2560 x 1440' },
      { label: "Refresh", value: "240Hz, 1ms GtG" },
      { label: "Sync", value: "NVIDIA G-SYNC compatible, AMD FreeSync Premium" },
      { label: "Colour", value: "95% DCI-P3, HDR400" },
      { label: "Inputs", value: "2 x HDMI 2.1, 1 x DisplayPort 1.4, USB hub" },
      { label: "Warranty", value: "36 months" },
    ],
    highlights: ["Dead-pixel check on collection", "DisplayPort cable included"],
    imageUrl: IMG.monitorA,
    featured: true,
    rating: 48,
  },
  {
    slug: "dell-ultrasharp-27-4k-usbc",
    name: "Dell UltraSharp 27\" 4K USB-C",
    brand: "Dell",
    categorySlug: "monitors",
    priceCents: 52900,
    stock: 6,
    shortDescription: "Factory-calibrated 4K panel with 90W USB-C charging and a built-in hub.",
    description:
      "One cable to your laptop for display, data and charging. The UltraSharp is what we recommend for design, photo and office work where colour accuracy matters. Includes a 3-year advanced exchange warranty.",
    specs: [
      { label: "Panel", value: '27" IPS Black, 4K 3840 x 2160' },
      { label: "Colour", value: "98% DCI-P3, factory calibrated" },
      { label: "USB-C", value: "90W power delivery, DisplayPort alt mode" },
      { label: "Ergonomics", value: "Height, tilt, swivel, pivot" },
      { label: "Warranty", value: "3 years advanced exchange" },
    ],
    highlights: ["Single-cable laptop docking", "Ergonomic stand included"],
    imageUrl: IMG.monitorB,
    rating: 48,
  },
  {
    slug: "aoc-24-165hz-fhd-monitor",
    name: "AOC 24\" 165Hz FHD Monitor",
    brand: "AOC",
    categorySlug: "monitors",
    priceCents: 14900,
    stock: 14,
    badge: "Budget pick",
    shortDescription: "Smooth 165Hz gaming on a budget, with a height-adjustable stand.",
    description:
      "The best value first gaming monitor on our shelf. 165Hz, 1ms and a genuinely decent stand — no wobble, proper height adjustment. Perfect partner for an entry gaming build.",
    specs: [
      { label: "Panel", value: '23.8" VA, FHD 1920 x 1080' },
      { label: "Refresh", value: "165Hz, 1ms MPRT" },
      { label: "Inputs", value: "2 x HDMI, 1 x DisplayPort" },
      { label: "Warranty", value: "36 months" },
    ],
    highlights: ["Height-adjustable stand", "Free setup and cable management"],
    imageUrl: IMG.monitorC,
    rating: 44,
  },
  {
    slug: "steelseries-apex-pro-tkl-keyboard",
    name: "SteelSeries Apex Pro TKL Keyboard",
    brand: "SteelSeries",
    categorySlug: "peripherals",
    priceCents: 17900,
    compareAtCents: 19900,
    stock: 9,
    shortDescription: "Adjustable OmniPoint switches, aluminium frame and per-key RGB.",
    description:
      "Type like a keyboard, trigger like a mouse click. The Apex Pro lets you set actuation from 0.1mm to 4mm per key, which is why we keep it on the demo desk. Come and try it before you buy — that's what the shop is for.",
    specs: [
      { label: "Switches", value: "OmniPoint 2.0 adjustable magnetic" },
      { label: "Layout", value: "TKL, ANSI" },
      { label: "Build", value: "Aluminium top plate, PBT keycaps" },
      { label: "Extras", value: "OLED smart display, USB passthrough" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Try before you buy on our demo desk", "Free keycap puller"],
    imageUrl: IMG.keyboardA,
    rating: 47,
  },
  {
    slug: "logitech-g-pro-x-superlight-2",
    name: "Logitech G Pro X Superlight 2",
    brand: "Logitech",
    categorySlug: "peripherals",
    priceCents: 14900,
    stock: 11,
    shortDescription: "60g wireless esports mouse with the HERO 2 sensor and 95-hour battery.",
    description:
      "The mouse most competitive players ask for. 60 grams, a flawless sensor and a battery measured in weeks rather than days. We can install grip tape and set your DPI profile in store.",
    specs: [
      { label: "Weight", value: "60g" },
      { label: "Sensor", value: "HERO 2, up to 32,000 DPI" },
      { label: "Battery", value: "Up to 95 hours" },
      { label: "Connection", value: "Lightspeed wireless" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Grip tape fitting", "DPI profile setup"],
    imageUrl: IMG.workspaceA,
    rating: 49,
  },
  {
    slug: "hyperx-cloud-iii-wireless",
    name: "HyperX Cloud III Wireless Headset",
    brand: "HyperX",
    categorySlug: "peripherals",
    priceCents: 13900,
    stock: 13,
    shortDescription: "120-hour battery, comfortable memory foam and a clear detachable mic.",
    description:
      "A headset you can wear all day without a headache. Warm, punchy sound, a genuinely good microphone and a battery that lasts a working week. Includes an audio setup check with your machine.",
    specs: [
      { label: "Drivers", value: "53mm angled dynamic" },
      { label: "Battery", value: "Up to 120 hours" },
      { label: "Mic", value: "10mm detachable, noise-cancelling" },
      { label: "Connection", value: "2.4GHz wireless, USB-C charge" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Discord audio setup included", "Memory foam earcups"],
    imageUrl: IMG.headsetA,
    rating: 46,
  },
  {
    slug: "tplink-archer-be550-wifi-7-router",
    name: "TP-Link Archer BE550 WiFi 7 Router",
    brand: "TP-Link",
    categorySlug: "networking",
    priceCents: 24900,
    stock: 7,
    shortDescription: "WiFi 7 tri-band router with 2.5G ports — whole-home coverage with easy setup.",
    description:
      "If your video calls drop in the back room, the router is usually the problem. WiFi 7 brings multi-gig ports and much better handling of lots of devices at once. We can install, configure your network name and set up a guest network on site.",
    specs: [
      { label: "Standard", value: "WiFi 7 (802.11be) tri-band" },
      { label: "Speed", value: "Up to 9.2 Gbps combined" },
      { label: "Ports", value: "1 x 2.5G WAN, 4 x 2.5G LAN, USB 3.0" },
      { label: "Coverage", value: "Up to 2,800 sq ft" },
      { label: "Warranty", value: "36 months" },
    ],
    highlights: ["On-site network setup available", "Guest network configuration"],
    imageUrl: IMG.routerB,
    rating: 47,
  },
  {
    slug: "netgear-8-port-gigabit-switch",
    name: "Netgear 8-Port Gigabit Switch",
    brand: "Netgear",
    categorySlug: "networking",
    priceCents: 3999,
    stock: 20,
    shortDescription: "Fanless, plug-and-play 8-port switch for small offices and home labs.",
    description:
      "The simple fix for an office that has run out of network ports. Metal case, fanless and silent, with auto-sensing ports. We can terminate cables and patch to your rack as part of an install.",
    specs: [
      { label: "Ports", value: "8 x Gigabit Ethernet" },
      { label: "Switching capacity", value: "16 Gbps" },
      { label: "Case", value: "Fanless metal" },
      { label: "Warranty", value: "Limited lifetime" },
    ],
    highlights: ["Cable termination available", "Rack-mount kit included"],
    imageUrl: IMG.switchA,
    rating: 45,
  },
  {
    slug: "anker-100w-usb-c-charger",
    name: "Anker 100W USB-C GaN Charger",
    brand: "Anker",
    categorySlug: "peripherals",
    priceCents: 5900,
    stock: 25,
    badge: "Add-on",
    shortDescription: "Charge a laptop, phone and tablet from one palm-sized brick.",
    description:
      "A compact 100W GaN charger with three ports. This lives in a lot of our customers' laptop bags — small enough to forget, powerful enough for a full laptop. Includes a 2m braided USB-C cable.",
    specs: [
      { label: "Output", value: "100W total, 2 x USB-C, 1 x USB-A" },
      { label: "Technology", value: "GaN II, compact folding pins" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["2m braided cable included", "Charges laptops and phones"],
    imageUrl: IMG.workspaceB,
    rating: 46,
  },
  {
    slug: "corsair-4000d-airflow-case",
    name: "Corsair 4000D Airflow Case",
    brand: "Corsair",
    categorySlug: "components",
    priceCents: 9900,
    stock: 12,
    shortDescription: "High-airflow mid-tower with tempered glass and excellent cable management.",
    description:
      "The case most of our custom builds start with. Mesh front, room for a 360mm radiator and genuinely straightforward cable routing. We can move your existing build into it and tidy everything up.",
    specs: [
      { label: "Form factor", value: "Mid-tower ATX" },
      { label: "Front", value: "Mesh, 2 x 120mm fans included" },
      { label: "Radiator", value: "Up to 360mm front, 240mm top" },
      { label: "Warranty", value: "24 months" },
    ],
    highlights: ["Build migration service", "Cable management included"],
    imageUrl: IMG.desktopD,
    rating: 45,
  },
];

const serviceRows = [
  {
    slug: "laptop-screen-replacement",
    name: "Laptop Screen Replacement",
    tagline: "Cracked or flickering display fixed in 24-48 hours",
    description:
      "We keep a large stock of panels for common laptop models, so most screen replacements are finished within 24 hours. If we need to order your panel, we'll give you an exact price and lead time before you commit.",
    priceFromCents: 8900,
    turnaround: "24-48 hours",
    icon: "🖥️",
    features: [
      "Exact-match panels, not budget substitutes",
      "Free damage assessment before any work",
      "90-day warranty on parts and labour",
    ],
    popular: true,
    sortOrder: 1,
  },
  {
    slug: "virus-removal-tune-up",
    name: "Virus Removal & Tune-Up",
    tagline: "Slow, pop-up-plagued PCs brought back to life",
    description:
      "A full clean-out: malware removal, startup de-cluttering, driver updates, storage health check and an SSD upgrade recommendation if you need one. Your data stays where it is — we never wipe without asking.",
    priceFromCents: 4900,
    turnaround: "Same day",
    icon: "🛡️",
    features: [
      "Malware and adware removal",
      "Startup and performance optimisation",
      "Data-safe — we call before wiping anything",
    ],
    popular: false,
    sortOrder: 2,
  },
  {
    slug: "custom-pc-build",
    name: "Custom PC Build",
    tagline: "Your spec, assembled, cable-managed and stress-tested",
    description:
      "Bring us a budget and a use case, or your own parts list. We'll spec it, build it, tune the fan curves, install Windows and your drivers, then run a two-hour stability test. You get photos of the build and a parts-by-parts invoice.",
    priceFromCents: 9900,
    turnaround: "2-4 days",
    icon: "🔧",
    features: [
      "Free parts consultation and compatibility check",
      "Professional cable management",
      "2-hour burn-in and thermal validation",
      "36-month labour warranty on our builds",
    ],
    popular: true,
    sortOrder: 3,
  },
  {
    slug: "data-recovery",
    name: "Data Recovery",
    tagline: "Photos, documents and invoices recovered from failing drives",
    description:
      "We work on failed HDDs, SSDs, USB drives and memory cards in a controlled environment. No recovery, no fee on logical recoveries. We'll tell you honestly if a drive needs to go to a specialist lab.",
    priceFromCents: 12900,
    turnaround: "3-7 days",
    icon: "💾",
    features: [
      "No recovery, no fee on logical cases",
      "Free initial evaluation",
      "Your data never leaves the shop",
    ],
    popular: false,
    sortOrder: 4,
  },
  {
    slug: "diagnostics",
    name: "Hardware Diagnostics",
    tagline: "Not sure what's wrong? We'll find out for free.",
    description:
      "Bring your machine in and we'll run a full hardware diagnostic: storage health, memory test, thermal behaviour, battery wear and power delivery. You get a written report and a fixed quote before any chargeable work begins.",
    priceFromCents: 0,
    turnaround: "Within 24 hours",
    icon: "🔍",
    features: [
      "Free 30-point hardware inspection",
      "Written findings and fixed quote",
      "No obligation to proceed",
    ],
    popular: true,
    sortOrder: 5,
  },
  {
    slug: "business-it-support",
    name: "Business IT Support",
    tagline: "Managed support for offices, clinics and schools",
    description:
      "Monthly support for small businesses: remote helpdesk, patching, backup verification and on-site visits. We already look after offices, clinics and schools across the region, with a four-hour response on critical issues.",
    priceFromCents: 19900,
    turnaround: "Monthly plan",
    icon: "🏢",
    features: [
      "Remote and on-site support",
      "Backup monitoring and verification",
      "4-hour critical response SLA",
      "Loaner equipment for downtime",
    ],
    popular: false,
    sortOrder: 6,
  },
];

export const seedCategories = categoryRows;
export const seedProducts = productRows;
export const seedServices = serviceRows;

let seedPromise: Promise<void> | null = null;

async function runSeed() {
  const existing = await db.select({ id: categories.id }).from(categories).limit(1);
  if (existing.length > 0) return;

  await db.insert(categories).values(categoryRows).onConflictDoNothing();
  await db.insert(products).values(productRows).onConflictDoNothing();
  await db.insert(services).values(serviceRows).onConflictDoNothing();

  const seededOrder = await db
    .insert(orders)
    .values({
      orderNumber: "NV-100241",
      customerName: "Priya Raman",
      email: "priya.raman@example.com",
      phone: "555 0142",
      fulfillment: "Pickup",
      notes: "Please install Office before pickup.",
      totalCents: 182900,
      status: "Ready for pickup",
    })
    .onConflictDoNothing()
    .returning({ id: orders.id });

  if (seededOrder[0]) {
    await db.insert(orderItems).values([
      {
        orderId: seededOrder[0].id,
        name: "ASUS ROG Strix G16 (2025)",
        unitPriceCents: 144900,
        quantity: 1,
      },
      {
        orderId: seededOrder[0].id,
        name: "Anker 100W USB-C GaN Charger",
        unitPriceCents: 5900,
        quantity: 1,
      },
      {
        orderId: seededOrder[0].id,
        name: "HyperX Cloud III Wireless Headset",
        unitPriceCents: 13900,
        quantity: 1,
      },
      {
        orderId: seededOrder[0].id,
        name: "Fitting & setup service",
        unitPriceCents: 3900,
        quantity: 1,
      },
    ]);
  }

  await db
    .insert(repairRequests)
    .values([
      {
        reference: "RP-30512",
        name: "Daniel Okafor",
        email: "d.okafor@example.com",
        phone: "555 0198",
        deviceType: "Laptop",
        brandModel: "Dell XPS 13 9310",
        serviceSlug: "laptop-screen-replacement",
        issue: "Screen cracked near the hinge after a drop. Everything else works fine.",
        preferredDate: "2026-03-18",
        dropOff: "Drop-off",
        status: "In progress",
      },
      {
        reference: "RP-30513",
        name: "Marta Silva",
        email: "marta.silva@example.com",
        phone: "555 0166",
        deviceType: "Desktop",
        brandModel: "Custom build (2019)",
        serviceSlug: "diagnostics",
        issue: "Random shutdowns while gaming. Suspect the power supply.",
        preferredDate: "2026-03-19",
        dropOff: "Home pickup",
        status: "Received",
      },
      {
        reference: "RP-30514",
        name: "Greenfield Clinic",
        email: "it@greenfieldclinic.example",
        phone: "555 0121",
        deviceType: "Network",
        brandModel: "Office switch cabinet",
        serviceSlug: "business-it-support",
        issue: "Front desk workstation loses connection every morning. Needs an on-site visit.",
        preferredDate: "2026-03-20",
        dropOff: "On-site visit",
        status: "Completed",
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(messages)
    .values([
      {
        name: "Sam Whitaker",
        email: "sam.w@example.com",
        phone: "555 0180",
        subject: "Bulk laptops for a school",
        message: "We need 20 refurbished laptops for a classroom. Can you quote with a 3-year warranty?",
      },
      {
        name: "Aiko Tanaka",
        email: "aiko.t@example.com",
        phone: "555 0110",
        subject: "RTX 4070 stock",
        message: "Do you have the 4070 SUPER in stock, and can you fit it on Saturday?",
        isRead: true,
      },
    ])
    .onConflictDoNothing();
}

export function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

export const images = IMG;

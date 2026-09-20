export type BuildUseCase = "gaming" | "creator" | "office";
export type BudgetTier = "entry" | "mid" | "high" | "flagship";
export type GpuBrand = "NVIDIA" | "AMD" | "Intel";

export type GameFpsEstimate = {
  game: string;
  fps1080p: string;
  fps1440p: string;
};

export type Build = {
  slug: string;
  name: string;
  shortDescription: string;
  priceCad: number;
  budgetTier: BudgetTier;
  useCase: BuildUseCase;
  gpuBrand: GpuBrand;
  performanceBadge: string;
  heroImage: string;
  gallery: string[];
  keySpecs: string[];
  fullSpecs: Record<string, string>;
  fpsEstimates: GameFpsEstimate[];
  included: string[];
  upgradeOptions: string[];
  stripeCheckoutUrl?: string;
  relatedSlugs: string[];
};

export const builds: Build[] = [
  {
    slug: "pulse-1080",
    name: "Pulse 1080",
    shortDescription: "Entry-level 1080p gaming and school/work multitasking.",
    priceCad: 999, // TODO: verify
    budgetTier: "entry",
    useCase: "gaming",
    gpuBrand: "NVIDIA",
    performanceBadge: "1080p High · ~95 FPS",
    heroImage: "/images/build-pulse-1080-main.svg",
    gallery: ["/images/build-pulse-1080-main.svg", "/images/build-pulse-1080-side.svg"],
    keySpecs: ["Ryzen 5 7600", "RTX 4060", "16GB DDR5", "1TB NVMe"],
    fullSpecs: {
      CPU: "AMD Ryzen 5 7600", // TODO: verify
      GPU: "NVIDIA GeForce RTX 4060 8GB", // TODO: verify
      RAM: "16GB DDR5-6000",
      Storage: "1TB PCIe 4.0 NVMe SSD",
      Motherboard: "B650 Wi-Fi",
      PSU: "650W 80+ Gold",
      Cooling: "240mm AIO",
      Case: "Airflow Mid-Tower",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "165", fps1440p: "122" },
      { game: "Warzone", fps1080p: "118", fps1440p: "84" },
      { game: "Cyberpunk 2077", fps1080p: "82", fps1440p: "58" },
      { game: "Apex Legends", fps1080p: "170", fps1440p: "126" },
      { game: "Valorant", fps1080p: "300+", fps1440p: "250+" },
    ],
    included: ["Windows 11", "2-year limited warranty", "24-hour stress test", "Cable-managed build"],
    upgradeOptions: ["32GB RAM", "2TB NVMe", "Wi-Fi 7 card"],
    relatedSlugs: ["nova-1440", "atlas-office-pro"],
  },
  {
    slug: "atlas-office-pro",
    name: "Atlas Office Pro",
    shortDescription: "Quiet productivity PC for office, browsing, and accounting.",
    priceCad: 899, // TODO: verify
    budgetTier: "entry",
    useCase: "office",
    gpuBrand: "Intel",
    performanceBadge: "Office / Multi-task · Silent",
    heroImage: "/images/build-atlas-office-main.svg",
    gallery: ["/images/build-atlas-office-main.svg", "/images/build-atlas-office-side.svg"],
    keySpecs: ["Core i5-14400", "Intel UHD", "16GB DDR5", "1TB NVMe"],
    fullSpecs: {
      CPU: "Intel Core i5-14400", // TODO: verify
      GPU: "Integrated Intel UHD 730",
      RAM: "16GB DDR5-5600",
      Storage: "1TB PCIe 4.0 NVMe SSD",
      Motherboard: "B760 mATX",
      PSU: "550W 80+ Bronze",
      Cooling: "Tower air cooler",
      Case: "Compact mATX",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "70", fps1440p: "45" },
      { game: "Rocket League", fps1080p: "110", fps1440p: "80" },
      { game: "Minecraft", fps1080p: "140", fps1440p: "95" },
      { game: "CS2", fps1080p: "75", fps1440p: "50" },
      { game: "Valorant", fps1080p: "120", fps1440p: "85" },
    ],
    included: ["Windows 11 Pro", "2-year limited warranty", "Burn-in testing", "Cable-managed build"],
    upgradeOptions: ["Discrete GPU", "32GB RAM", "Dual-drive setup"],
    relatedSlugs: ["pulse-1080", "forge-creator"],
  },
  {
    slug: "nova-1440",
    name: "Nova 1440",
    shortDescription: "Balanced 1440p machine for high-refresh gaming and streaming.",
    priceCad: 1599, // TODO: verify
    budgetTier: "mid",
    useCase: "gaming",
    gpuBrand: "AMD",
    performanceBadge: "1440p High · ~120 FPS",
    heroImage: "/images/build-nova-1440-main.svg",
    gallery: ["/images/build-nova-1440-main.svg", "/images/build-nova-1440-side.svg"],
    keySpecs: ["Ryzen 7 7700", "RX 7800 XT", "32GB DDR5", "1TB NVMe"],
    fullSpecs: {
      CPU: "AMD Ryzen 7 7700", // TODO: verify
      GPU: "AMD Radeon RX 7800 XT 16GB", // TODO: verify
      RAM: "32GB DDR5-6000",
      Storage: "1TB PCIe 4.0 NVMe SSD",
      Motherboard: "B650 ATX",
      PSU: "750W 80+ Gold",
      Cooling: "240mm AIO",
      Case: "ATX airflow tower",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "220", fps1440p: "160" },
      { game: "Warzone", fps1080p: "150", fps1440p: "121" },
      { game: "Cyberpunk 2077", fps1080p: "108", fps1440p: "82" },
      { game: "Apex Legends", fps1080p: "240", fps1440p: "170" },
      { game: "Hogwarts Legacy", fps1080p: "100", fps1440p: "76" },
    ],
    included: ["Windows 11", "3-year labor warranty", "48-hour stress test", "Cable-managed build"],
    upgradeOptions: ["2TB NVMe", "Wi-Fi 7", "ARGB fan kit"],
    stripeCheckoutUrl: "https://buy.stripe.com/test_nova1440",
    relatedSlugs: ["pulse-1080", "titan-4k"],
  },
  {
    slug: "forge-creator",
    name: "Forge Creator",
    shortDescription: "Creator-first workstation for editing, rendering, and design.",
    priceCad: 2299, // TODO: verify
    budgetTier: "high",
    useCase: "creator",
    gpuBrand: "NVIDIA",
    performanceBadge: "4K Edit / Render · CUDA Optimized",
    heroImage: "/images/build-forge-creator-main.svg",
    gallery: ["/images/build-forge-creator-main.svg", "/images/build-forge-creator-side.svg"],
    keySpecs: ["Core i7-14700K", "RTX 4070 SUPER", "64GB DDR5", "2TB NVMe"],
    fullSpecs: {
      CPU: "Intel Core i7-14700K", // TODO: verify
      GPU: "NVIDIA RTX 4070 SUPER 12GB", // TODO: verify
      RAM: "64GB DDR5-6000",
      Storage: "2TB PCIe 4.0 NVMe SSD",
      Motherboard: "Z790 Creator Wi-Fi",
      PSU: "850W 80+ Gold",
      Cooling: "360mm AIO",
      Case: "Silent creator chassis",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "250", fps1440p: "185" },
      { game: "Warzone", fps1080p: "178", fps1440p: "138" },
      { game: "Cyberpunk 2077", fps1080p: "122", fps1440p: "92" },
      { game: "Apex Legends", fps1080p: "270", fps1440p: "200" },
      { game: "Forza Horizon 5", fps1080p: "170", fps1440p: "132" },
    ],
    included: ["Windows 11 Pro", "3-year warranty", "Color-calibrated creator profile", "Cable-managed build"],
    upgradeOptions: ["96GB RAM", "4TB NVMe", "10GbE NIC"],
    stripeCheckoutUrl: "https://buy.stripe.com/test_forgecreator",
    relatedSlugs: ["nova-1440", "titan-4k"],
  },
  {
    slug: "titan-4k",
    name: "Titan 4K",
    shortDescription: "Flagship 4K gaming and creator hybrid with top-end thermals.",
    priceCad: 3499, // TODO: verify
    budgetTier: "flagship",
    useCase: "gaming",
    gpuBrand: "NVIDIA",
    performanceBadge: "4K Ultra · ~100 FPS",
    heroImage: "/images/build-titan-4k-main.svg",
    gallery: ["/images/build-titan-4k-main.svg", "/images/build-titan-4k-side.svg"],
    keySpecs: ["Ryzen 7 9800X3D", "RTX 5080", "32GB DDR5", "2TB NVMe"],
    fullSpecs: {
      CPU: "AMD Ryzen 7 9800X3D", // TODO: verify
      GPU: "NVIDIA GeForce RTX 5080 16GB", // TODO: verify
      RAM: "32GB DDR5-6400",
      Storage: "2TB PCIe 5.0 NVMe SSD",
      Motherboard: "X870E ATX",
      PSU: "1000W 80+ Gold",
      Cooling: "360mm AIO",
      Case: "Premium ATX airflow tower",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "300+", fps1440p: "240" },
      { game: "Warzone", fps1080p: "220", fps1440p: "170" },
      { game: "Cyberpunk 2077", fps1080p: "150", fps1440p: "112" },
      { game: "Apex Legends", fps1080p: "300+", fps1440p: "240" },
      { game: "Starfield", fps1080p: "142", fps1440p: "106" },
    ],
    included: ["Windows 11", "3-year premium warranty", "72-hour stress test", "Cable-managed build"],
    upgradeOptions: ["64GB DDR5", "4TB NVMe", "Custom sleeved cables"],
    stripeCheckoutUrl: "https://buy.stripe.com/test_titan4k",
    relatedSlugs: ["forge-creator", "nova-1440"],
  },
  {
    slug: "studio-threadripper",
    name: "Studio Threadripper",
    shortDescription: "Heavy production workstation for CAD, simulation, and VFX.",
    priceCad: 3299, // TODO: verify
    budgetTier: "flagship",
    useCase: "creator",
    gpuBrand: "AMD",
    performanceBadge: "Workstation · Render Focused",
    heroImage: "/images/build-studio-threadripper-main.svg",
    gallery: ["/images/build-studio-threadripper-main.svg", "/images/build-studio-threadripper-side.svg"],
    keySpecs: ["Ryzen 9 9950X", "RX 7900 XTX", "64GB DDR5", "2TB NVMe"],
    fullSpecs: {
      CPU: "AMD Ryzen 9 9950X", // TODO: verify
      GPU: "AMD Radeon RX 7900 XTX 24GB", // TODO: verify
      RAM: "64GB DDR5-6000",
      Storage: "2TB PCIe 4.0 NVMe SSD",
      Motherboard: "X870E Creator",
      PSU: "1000W 80+ Gold",
      Cooling: "360mm AIO",
      Case: "High-airflow workstation tower",
    },
    fpsEstimates: [
      { game: "Fortnite", fps1080p: "270", fps1440p: "205" },
      { game: "Warzone", fps1080p: "195", fps1440p: "154" },
      { game: "Cyberpunk 2077", fps1080p: "135", fps1440p: "101" },
      { game: "Apex Legends", fps1080p: "300", fps1440p: "230" },
      { game: "Forza Horizon 5", fps1080p: "188", fps1440p: "146" },
    ],
    included: ["Windows 11 Pro", "3-year premium warranty", "72-hour stress test", "Cable-managed build"],
    upgradeOptions: ["128GB RAM", "Dual NVMe scratch disks", "10GbE networking"],
    stripeCheckoutUrl: "https://buy.stripe.com/test_studio",
    relatedSlugs: ["forge-creator", "titan-4k"],
  },
];

export const buildBySlug = Object.fromEntries(builds.map((build) => [build.slug, build]));

export type UseCase = "gaming" | "creator" | "office";

export type Cpu = {
  id: string;
  name: string;
  socket: "AM5" | "LGA1700";
  priceCad: number;
  tdpWatts: number;
  useCases: UseCase[];
};

export type Gpu = {
  id: string;
  name: string;
  brand: "NVIDIA" | "AMD" | "Intel";
  priceCad: number;
  boardPowerWatts: number;
  lengthMm: number;
  useCases: UseCase[];
};

export type Memory = { id: string; name: string; capacityGb: number; priceCad: number };
export type Storage = { id: string; name: string; size: string; priceCad: number };
export type CaseOption = {
  id: string;
  name: string;
  size: "mATX" | "ATX";
  maxGpuLengthMm: number;
  includedPsuWatts: number;
  priceCad: number;
};

export type Extra = { id: string; name: string; priceCad: number; addedWatts?: number };

export const budgetOptions = [
  { id: "budget-900-1200", label: "$900–$1,200 CAD", min: 900, max: 1200 },
  { id: "budget-1200-1800", label: "$1,200–$1,800 CAD", min: 1200, max: 1800 },
  { id: "budget-1800-2500", label: "$1,800–$2,500 CAD", min: 1800, max: 2500 },
  { id: "budget-2500-3500", label: "$2,500–$3,500 CAD", min: 2500, max: 3500 },
] as const;

export const cpuOptions: Cpu[] = [
  { id: "cpu-r5-7600", name: "AMD Ryzen 5 7600", socket: "AM5", priceCad: 279, tdpWatts: 65, useCases: ["gaming", "office"] }, // TODO: verify
  { id: "cpu-r7-7700", name: "AMD Ryzen 7 7700", socket: "AM5", priceCad: 409, tdpWatts: 65, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "cpu-r7-9700x", name: "AMD Ryzen 7 9700X", socket: "AM5", priceCad: 499, tdpWatts: 65, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "cpu-r9-9950x", name: "AMD Ryzen 9 9950X", socket: "AM5", priceCad: 949, tdpWatts: 170, useCases: ["creator"] }, // TODO: verify
  { id: "cpu-i5-14400", name: "Intel Core i5-14400", socket: "LGA1700", priceCad: 309, tdpWatts: 65, useCases: ["office", "gaming"] }, // TODO: verify
  { id: "cpu-i5-14600k", name: "Intel Core i5-14600K", socket: "LGA1700", priceCad: 429, tdpWatts: 125, useCases: ["gaming"] }, // TODO: verify
  { id: "cpu-i7-14700k", name: "Intel Core i7-14700K", socket: "LGA1700", priceCad: 599, tdpWatts: 125, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "cpu-i9-14900k", name: "Intel Core i9-14900K", socket: "LGA1700", priceCad: 799, tdpWatts: 125, useCases: ["creator"] }, // TODO: verify
];

export const gpuOptions: Gpu[] = [
  { id: "gpu-rtx-4060", name: "NVIDIA RTX 4060 8GB", brand: "NVIDIA", priceCad: 439, boardPowerWatts: 115, lengthMm: 242, useCases: ["gaming", "office"] }, // TODO: verify
  { id: "gpu-rtx-4070s", name: "NVIDIA RTX 4070 SUPER 12GB", brand: "NVIDIA", priceCad: 829, boardPowerWatts: 220, lengthMm: 300, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "gpu-rtx-4080s", name: "NVIDIA RTX 4080 SUPER 16GB", brand: "NVIDIA", priceCad: 1399, boardPowerWatts: 320, lengthMm: 340, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "gpu-rx-7700xt", name: "AMD RX 7700 XT 12GB", brand: "AMD", priceCad: 559, boardPowerWatts: 245, lengthMm: 280, useCases: ["gaming"] }, // TODO: verify
  { id: "gpu-rx-7800xt", name: "AMD RX 7800 XT 16GB", brand: "AMD", priceCad: 699, boardPowerWatts: 263, lengthMm: 305, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "gpu-rx-7900xtx", name: "AMD RX 7900 XTX 24GB", brand: "AMD", priceCad: 1299, boardPowerWatts: 355, lengthMm: 320, useCases: ["gaming", "creator"] }, // TODO: verify
  { id: "gpu-a770", name: "Intel Arc A770 16GB", brand: "Intel", priceCad: 429, boardPowerWatts: 225, lengthMm: 267, useCases: ["office", "creator"] }, // TODO: verify
];

export const ramOptions: Memory[] = [
  { id: "ram-16", name: "16GB DDR5-5600", capacityGb: 16, priceCad: 89 }, // TODO: verify
  { id: "ram-32", name: "32GB DDR5-6000", capacityGb: 32, priceCad: 159 }, // TODO: verify
  { id: "ram-64", name: "64GB DDR5-6000", capacityGb: 64, priceCad: 299 }, // TODO: verify
  { id: "ram-96", name: "96GB DDR5-6000", capacityGb: 96, priceCad: 479 }, // TODO: verify
  { id: "ram-128", name: "128GB DDR5-5600", capacityGb: 128, priceCad: 639 }, // TODO: verify
];

export const storageOptions: Storage[] = [
  { id: "storage-1tb", name: "1TB PCIe 4.0 NVMe", size: "1TB", priceCad: 99 }, // TODO: verify
  { id: "storage-2tb", name: "2TB PCIe 4.0 NVMe", size: "2TB", priceCad: 179 }, // TODO: verify
  { id: "storage-4tb", name: "4TB PCIe 4.0 NVMe", size: "4TB", priceCad: 349 }, // TODO: verify
  { id: "storage-2tb-gen5", name: "2TB PCIe 5.0 NVMe", size: "2TB", priceCad: 279 }, // TODO: verify
  { id: "storage-8tb", name: "8TB SATA SSD", size: "8TB", priceCad: 699 }, // TODO: verify
];

export const caseOptions: CaseOption[] = [
  { id: "case-compact", name: "Compact mATX Airflow", size: "mATX", maxGpuLengthMm: 300, includedPsuWatts: 650, priceCad: 119 }, // TODO: verify
  { id: "case-nova", name: "Nova ATX RGB", size: "ATX", maxGpuLengthMm: 360, includedPsuWatts: 750, priceCad: 179 }, // TODO: verify
  { id: "case-silent", name: "Silent Creator ATX", size: "ATX", maxGpuLengthMm: 340, includedPsuWatts: 850, priceCad: 229 }, // TODO: verify
  { id: "case-premium", name: "Premium Glass ATX", size: "ATX", maxGpuLengthMm: 380, includedPsuWatts: 1000, priceCad: 329 }, // TODO: verify
  { id: "case-workstation", name: "Workstation Mesh ATX", size: "ATX", maxGpuLengthMm: 365, includedPsuWatts: 1000, priceCad: 289 }, // TODO: verify
];

export const extrasOptions: Extra[] = [
  { id: "extra-wifi7", name: "Wi-Fi 7 + Bluetooth 5.4 card", priceCad: 99, addedWatts: 8 }, // TODO: verify
  { id: "extra-sleeved", name: "Custom sleeved cable kit", priceCad: 79 }, // TODO: verify
  { id: "extra-fans", name: "Extra ARGB fan pack", priceCad: 69, addedWatts: 12 }, // TODO: verify
  { id: "extra-service", name: "Priority 48-hour build service", priceCad: 149 }, // TODO: verify
  { id: "extra-transfer", name: "Data transfer + app setup", priceCad: 129 }, // TODO: verify
  { id: "extra-support", name: "On-site support setup", priceCad: 199 }, // TODO: verify
  { id: "extra-capture", name: "Capture card install", priceCad: 249, addedWatts: 18 }, // TODO: verify
  { id: "extra-streamdeck", name: "Stream controls starter bundle", priceCad: 169, addedWatts: 10 }, // TODO: verify
  { id: "extra-cleaning", name: "First-year cleaning package", priceCad: 89 }, // TODO: verify
  { id: "extra-backup", name: "External backup drive 4TB", priceCad: 169, addedWatts: 7 }, // TODO: verify
];

export const motherboardBySocket = {
  AM5: { name: "B650 Wi-Fi board", socket: "AM5", priceCad: 229 }, // TODO: verify
  LGA1700: { name: "B760 Wi-Fi board", socket: "LGA1700", priceCad: 219 }, // TODO: verify
} as const;

export const baseAssemblyFeeCad = 199; // TODO: verify

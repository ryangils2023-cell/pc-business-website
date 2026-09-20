import {
  baseAssemblyFeeCad,
  budgetOptions,
  caseOptions,
  cpuOptions,
  extrasOptions,
  gpuOptions,
  motherboardBySocket,
  ramOptions,
  storageOptions,
  type UseCase,
} from "@/data/parts";

export type ConfigSelection = {
  budgetId: string;
  useCase: UseCase | "";
  cpuId: string;
  gpuId: string;
  ramId: string;
  storageId: string;
  caseId: string;
  extraIds: string[];
};

export const defaultConfigSelection: ConfigSelection = {
  budgetId: budgetOptions[1].id,
  useCase: "",
  cpuId: "",
  gpuId: "",
  ramId: "",
  storageId: "",
  caseId: "",
  extraIds: [],
};

export function getSelectionDetails(selection: ConfigSelection) {
  const budget = budgetOptions.find((item) => item.id === selection.budgetId);
  const cpu = cpuOptions.find((item) => item.id === selection.cpuId);
  const gpu = gpuOptions.find((item) => item.id === selection.gpuId);
  const ram = ramOptions.find((item) => item.id === selection.ramId);
  const storage = storageOptions.find((item) => item.id === selection.storageId);
  const chosenCase = caseOptions.find((item) => item.id === selection.caseId);
  const extras = extrasOptions.filter((item) => selection.extraIds.includes(item.id));
  const motherboard = cpu ? motherboardBySocket[cpu.socket] : undefined;

  return { budget, cpu, gpu, ram, storage, chosenCase, extras, motherboard };
}

export function calculateConfigPrice(selection: ConfigSelection) {
  const { cpu, gpu, ram, storage, chosenCase, extras, motherboard } = getSelectionDetails(selection);

  const total =
    (cpu?.priceCad ?? 0) +
    (gpu?.priceCad ?? 0) +
    (ram?.priceCad ?? 0) +
    (storage?.priceCad ?? 0) +
    (chosenCase?.priceCad ?? 0) +
    (motherboard?.priceCad ?? 0) +
    baseAssemblyFeeCad +
    extras.reduce((sum, item) => sum + item.priceCad, 0);

  return total;
}

export function checkCompatibility(selection: ConfigSelection) {
  const { budget, cpu, gpu, chosenCase, extras, motherboard } = getSelectionDetails(selection);

  const issues: string[] = [];

  if (cpu && motherboard && cpu.socket !== motherboard.socket) {
    issues.push(`CPU socket ${cpu.socket} does not match motherboard socket ${motherboard.socket}.`);
  }

  if (gpu && chosenCase && gpu.lengthMm > chosenCase.maxGpuLengthMm) {
    issues.push(
      `${gpu.name} (${gpu.lengthMm}mm) is longer than ${chosenCase.name} clearance (${chosenCase.maxGpuLengthMm}mm).`,
    );
  }

  const estimatedSystemWatts =
    (cpu?.tdpWatts ?? 0) +
    (gpu?.boardPowerWatts ?? 0) +
    extras.reduce((sum, item) => sum + (item.addedWatts ?? 0), 0) +
    120;

  const requiredPsuWithHeadroom = Math.round(estimatedSystemWatts * 1.25);
  if (chosenCase && requiredPsuWithHeadroom > chosenCase.includedPsuWatts) {
    issues.push(
      `Estimated requirement is ${requiredPsuWithHeadroom}W with headroom, but ${chosenCase.name} includes ${chosenCase.includedPsuWatts}W PSU.`,
    );
  }

  const totalPrice = calculateConfigPrice(selection);
  if (budget && (totalPrice < budget.min || totalPrice > budget.max)) {
    issues.push(`Current total ${totalPrice} is outside selected budget range ${budget.label}.`);
  }

  return {
    isCompatible: issues.length === 0,
    issues,
    estimatedSystemWatts,
    requiredPsuWithHeadroom,
  };
}

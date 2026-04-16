import { SLIDER_MAX, SLIDER_MIN } from "@/lib/slider-constants";

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return SLIDER_MIN;
  }

  return Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, value));
}

export function computeFakeSliderValue(baseValue: number, masterValue: number): number {
  const safeBase = clampPercent(baseValue);
  const safeMaster = clampPercent(masterValue);
  return clampPercent(safeBase * (1 - safeMaster / 100));
}

export function applyMasterToBaseValues(baseValues: number[], masterValue: number): number[] {
  return baseValues.map((value) => computeFakeSliderValue(value, masterValue));
}


export const SLIDER_MIN = 0;
export const SLIDER_MAX = 100;

export const DEFAULT_SLIDER_COLOR = "#71717a";
export const DEFAULT_MASTER_TITLE = "Memoire / Contexte";
export const DEFAULT_MASTER_VALUE = 15;

export const DEFAULT_FAKE_SLIDER_TITLES = [
  "Raisonnement",
  "Autonomie",
  "Fiabilite",
] as const;

export const DEFAULT_FAKE_BASE_VALUES = [72, 68, 81] as const;

export type FakeSliderSeed = {
  title: string;
  baseValue: number;
};

export const DEFAULT_FAKE_SLIDERS: FakeSliderSeed[] = DEFAULT_FAKE_SLIDER_TITLES.map(
  (title, index) => ({
    title,
    baseValue: DEFAULT_FAKE_BASE_VALUES[index] ?? 70,
  }),
);

export { stone } from "./stone";
export type { PresetDefinition, PresetName } from "./types";
export { zinc } from "./zinc";

import { stone } from "./stone";
import type { PresetDefinition, PresetName } from "./types";
import { zinc } from "./zinc";

export const PRESETS: Record<PresetName, PresetDefinition> = {
  zinc,
  stone,
};

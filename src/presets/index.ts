export type { PresetDefinition, PresetName } from './types';
export { zinc } from './zinc';
export { stone } from './stone';

import type { PresetName, PresetDefinition } from './types';
import { zinc } from './zinc';
import { stone } from './stone';

export const PRESETS: Record<PresetName, PresetDefinition> = {
  zinc,
  stone,
};

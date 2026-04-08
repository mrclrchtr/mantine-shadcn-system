// Types

export { PRESETS, stone, zinc } from "./presets";
// Presets
export type { PresetDefinition, PresetName } from "./presets/types";
export { TOKEN_CSS_VAR_MAP } from "./tokens/maps";
export type { SemanticTokens } from "./tokens/semantic-tokens";

// Declaration merging side-effect
import "./types/mantine.d";

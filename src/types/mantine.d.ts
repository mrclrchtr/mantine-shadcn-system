import type { SemanticTokens } from '../tokens/semantic-tokens';
import type { PresetName } from '../presets/types';

declare module '@mantine/core' {
  export interface MantineThemeOther {
    semanticTokens: SemanticTokens;
    preset: PresetName;
  }
}

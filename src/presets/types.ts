import type { SemanticTokens } from '../tokens/semantic-tokens';

export type PresetName = 'zinc' | 'stone';

export interface PresetDefinition {
  name: PresetName;
  label: string;
  light: SemanticTokens;
  dark: SemanticTokens;
}

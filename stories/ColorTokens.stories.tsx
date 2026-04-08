import { useMantineTheme } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";
import { TOKEN_CSS_VAR_MAP } from "../src/tokens/maps";
import type { SemanticTokens } from "../src/tokens/semantic-tokens";

const COLOR_TOKEN_KEYS: (keyof SemanticTokens)[] = [
  "background",
  "foreground",
  "card",
  "cardForeground",
  "popover",
  "popoverForeground",
  "primary",
  "primaryForeground",
  "secondary",
  "secondaryForeground",
  "muted",
  "mutedForeground",
  "accent",
  "accentForeground",
  "destructive",
  "destructiveForeground",
  "border",
  "input",
  "ring",
];

function TokenSwatch({
  tokenKey,
  value,
  cssVar,
}: {
  tokenKey: string;
  value: string;
  cssVar: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.5rem 0",
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 8,
          backgroundColor: `var(${cssVar})`,
          border: "1px solid var(--app-border)",
          flexShrink: 0,
        }}
      />
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{tokenKey}</div>
        <div
          style={{
            fontSize: 12,
            color: "var(--app-muted-foreground)",
            fontFamily: "monospace",
          }}
        >
          {cssVar}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "var(--app-muted-foreground)",
            fontFamily: "monospace",
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

function ColorTokensGrid() {
  const theme = useMantineTheme();
  const tokens = theme.other.semanticTokens;

  return (
    <div>
      <h2 style={{ marginBottom: "1rem" }}>Color Tokens</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "0.25rem",
        }}
      >
        {COLOR_TOKEN_KEYS.map((key) => (
          <TokenSwatch
            key={key}
            tokenKey={key}
            value={tokens[key]}
            cssVar={TOKEN_CSS_VAR_MAP[key]}
          />
        ))}
      </div>

      <h2 style={{ marginTop: "2rem", marginBottom: "1rem" }}>Layout Tokens</h2>
      <div style={{ fontSize: 14, fontFamily: "monospace" }}>
        <div>radius: {tokens.radiusBase}</div>
        <div>font: {tokens.fontSans}</div>
        <div>shadow-xs: {tokens.shadowXs}</div>
        <div>shadow-sm: {tokens.shadowSm}</div>
        <div>shadow-md: {tokens.shadowMd}</div>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Tokens/Color Tokens",
  component: ColorTokensGrid,
};

export default meta;

type Story = StoryObj;

export const Default: Story = {};

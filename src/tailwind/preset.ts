/**
 * Tailwind CSS preset that maps --app-* semantic token CSS variables
 * into Tailwind theme utilities.
 *
 * Usage in tailwind.config.ts:
 *   import { mantineShadcnPreset } from 'mantine-shadcn-system/tailwind';
 *   export default { presets: [mantineShadcnPreset] };
 *
 * Then use classes like:
 *   bg-app-background, text-app-foreground, border-app-border, etc.
 */
export const mantineShadcnPreset = {
  theme: {
    extend: {
      colors: {
        app: {
          background: "var(--app-background)",
          foreground: "var(--app-foreground)",

          card: "var(--app-card)",
          "card-foreground": "var(--app-card-foreground)",

          popover: "var(--app-popover)",
          "popover-foreground": "var(--app-popover-foreground)",

          primary: "var(--app-primary)",
          "primary-foreground": "var(--app-primary-foreground)",

          secondary: "var(--app-secondary)",
          "secondary-foreground": "var(--app-secondary-foreground)",

          muted: "var(--app-muted)",
          "muted-foreground": "var(--app-muted-foreground)",

          accent: "var(--app-accent)",
          "accent-foreground": "var(--app-accent-foreground)",

          destructive: "var(--app-destructive)",
          "destructive-foreground": "var(--app-destructive-foreground)",

          border: "var(--app-border)",
          input: "var(--app-input)",
          ring: "var(--app-ring)",
        },
      },
      borderRadius: {
        app: "var(--app-radius)",
      },
      boxShadow: {
        "app-xs": "var(--app-shadow-xs)",
        "app-sm": "var(--app-shadow-sm)",
        "app-md": "var(--app-shadow-md)",
      },
      fontFamily: {
        "app-sans": "var(--app-font-sans)",
      },
    },
  },
};

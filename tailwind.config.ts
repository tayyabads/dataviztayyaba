import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * Signal Navy design tokens.
 * Every color used in the UI must resolve through one of these
 * semantic names — never reach for an arbitrary hex value in a component.
 */
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // navy-*, ink-*, and signal-soft resolve through CSS variables
        // (see globals.css) so every component that reaches for them
        // automatically flips between light and dark mode.
        navy: {
          950: "hsl(var(--navy-950))",
          900: "hsl(var(--navy-900))",
          800: "hsl(var(--navy-800))",
          700: "hsl(var(--navy-700))",
        },
        ink: {
          100: "hsl(var(--ink-100))",
          300: "hsl(var(--ink-300))",
          400: "hsl(var(--ink-400))",
          600: "hsl(var(--ink-600))",
        },
        signal: {
          DEFAULT: "#3E7BFA",
          soft: "hsl(var(--signal-soft))",
          dim: "#274E9E",
        },
        // Light-mode surface tokens, mapped via CSS variables in globals.css
        surface: "hsl(var(--surface))",
        "surface-foreground": "hsl(var(--surface-foreground))",

        // shadcn/ui contract — every generated component (Button, Dialog,
        // Tooltip, ...) reads colors through these names, which resolve to
        // our Signal Navy CSS variables in globals.css. Do not rename.
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Apple-scale display sizes with tight, intentional tracking
        "display-xl": [
          "clamp(3rem, 7vw, 6.5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "600" },
        ],
        "display-lg": [
          "clamp(2.25rem, 5vw, 4.25rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "600" },
        ],
        "display-md": [
          "clamp(1.75rem, 3vw, 2.75rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
      },
      boxShadow: {
        elevated:
          "0 1px 2px rgba(6,10,20,0.4), 0 24px 48px -12px rgba(6,10,20,0.55)",
        "glow-signal":
          "0 0 0 1px rgba(62,123,250,0.25), 0 0 40px -8px rgba(62,123,250,0.45)",
      },
      backgroundImage: {
        "grad-hero":
          "radial-gradient(60% 60% at 50% 0%, rgba(62,123,250,0.16) 0%, rgba(6,10,20,0) 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;

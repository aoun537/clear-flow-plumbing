/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /* Brand tokens — driven by the CSS variables in globals.css.
           Use `bg-brand`, `text-brand`, `bg-brand/10`, `bg-ink`, `bg-emergency`
           instead of hardcoded hex values so the site can be re-themed in one place. */
        brand: {
          DEFAULT: "hsl(var(--brand))",
          dark: "hsl(var(--brand-dark))",
          foreground: "hsl(var(--brand-foreground))",
        },
        emergency: "hsl(var(--emergency))",
        ink: "hsl(var(--ink))",
        surface: "hsl(var(--surface))",
        /* Primary text colour on the dark theme. Use `text-fg`, `text-fg/60`. */
        fg: "hsl(var(--fg))",

        /* shadcn semantic tokens (used by button/input/label) */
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
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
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
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2xl": "calc(var(--radius) + 6px)",
        "3xl": "calc(var(--radius) + 12px)",
      },
      boxShadow: {
        // Driven by --shadow so light sections get a soft slate shadow while
        // dark sections keep a black one.
        soft: "0 1px 2px 0 hsl(var(--shadow) / 0.30), 0 4px 16px -2px hsl(var(--shadow) / 0.25)",
        lift: "0 10px 34px -8px hsl(var(--shadow) / 0.55)",
      },
      transitionTimingFunction: {
        // Named token instead of an arbitrary value: Tailwind can't
        // disambiguate `ease-[cubic-bezier(...)]` and warns on every build.
        smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

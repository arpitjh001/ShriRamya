/** @type {import('tailwindcss').Config} */

// Every colour is an HSL triplet declared once in src/index.css.
const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    // Replaces Tailwind's defaults on purpose: these are the only radii and
    // shadows in the design system.
    borderRadius: {
      none: "0",
      sm: "calc(var(--radius) / 2)", // 2px: tags, badges, photography
      DEFAULT: "var(--radius)",
      md: "var(--radius)", // 4px: buttons, inputs, menus
      lg: "calc(var(--radius) * 2)", // 8px: cards, panels, dialogs
      full: "9999px", // circles only: avatars, swatches, icon buttons
    },
    boxShadow: {
      none: "none",
      overlay: "0 8px 24px hsl(var(--brand-charcoal) / 0.08)", // floating layers only
    },
    extend: {
      colors: {
        "royal-maroon": token("brand-maroon"),
        "deep-emerald": token("brand-emerald"),
        "royal-gold": token("brand-gold"),
        "gold-deep": token("brand-gold-deep"),
        "ivory": token("brand-ivory"),
        "charcoal": token("brand-charcoal"),
        whatsapp: {
          DEFAULT: token("whatsapp"),
          foreground: token("whatsapp-foreground"),
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: token("ring"),
        background: token("background"),
        foreground: token("foreground"),
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards",
        "scale-in": "scaleIn 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(24px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.96)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

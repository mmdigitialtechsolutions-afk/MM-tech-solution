// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "var(--bg-primary)",
        "bg-secondary": "var(--bg-secondary)",
        "bg-card": "var(--bg-card)",
        "accent-primary": "var(--accent-primary)",
        "accent-glow": "var(--accent-glow)",
        "accent-cta": "var(--accent-cta)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "border": "var(--border)"
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        heading: ["var(--font-space-grotesk)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)"
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
        "glow-purple": "var(--shadow-glow-purple)",
        card: "var(--shadow-card)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-30px) rotate(3deg)" }
        },
        "pulse-glow": {
          "0%": { boxShadow: "0 0 0 0 rgba(0, 212, 170, 0.4)" },
          "70%": { boxShadow: "0 0 0 12px rgba(0, 212, 170, 0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0, 212, 170, 0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "gradient-shift": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s infinite",
        marquee: "marquee 30s linear infinite",
        "gradient-shift": "gradient-shift 15s ease infinite"
      }
    }
  },
  plugins: []
};

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1120px",
      },
    },
    extend: {
      colors: {
        teal: {
          DEFAULT: "#1F4E5F",
          dark: "#163B47",
        },
        amber: {
          DEFAULT: "#F2A93B",
          dark: "#E0962A",
        },
        white: "#ffffff",
        mist: "#F3F7F8",
        line: "#D9E3E6",
        ink: "#12303A",
        "ink-soft": "#4A636C",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        xl: "14px",
        "2xl": "24px",
        full: "9999px",
      },
      boxShadow: {
        card: "0 6px 20px rgba(22, 59, 71, 0.08)",
      },
      spacing: {
        wrap: "1120px",
      },
      screens: {
        sm: "640px",
        md: "860px",
        lg: "960px",
      },
    },
  },
  plugins: [],
};
export default config;

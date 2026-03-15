import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto-sans-jp)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "card-bg": "var(--card-bg)",
        "card-border": "var(--card-border)",
        muted: "var(--muted)",
        "muted-light": "var(--muted-light)",
        accent: "var(--accent)",
        "accent-light": "var(--accent-light)",
        primary: "var(--primary)",
        "primary-light": "var(--primary-light)",
        "quote-bg": "var(--quote-bg)",
        "quote-border": "var(--quote-border)",
        "section-alt": "var(--section-alt)",
        "header-bg": "var(--header-bg)",
        "drawer-bg": "var(--drawer-bg)",
        purple: "var(--purple)",
        "purple-light": "var(--purple-light)",
        cyan: "var(--cyan)",
        "cyan-light": "var(--cyan-light)",
        success: "var(--success)",
        "success-light": "var(--success-light)",
      },
      boxShadow: {
        card: "var(--card-shadow)",
      },
    },
  },
  plugins: [],
};

export default config;

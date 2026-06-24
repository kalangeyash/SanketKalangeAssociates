import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#080808",
        "void-lifted": "#111111",
        stone: "#F0EAE0",
        "stone-dim": "#B8AFA4",
        limestone: "#C4A882",
        brass: "#8C6A3A",
        "brass-dark": "#5C421F",
        mist: "#555555",
        rule: "#1E1E1E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "Courier New", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1.5" }],
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.7" }],
        lg: ["1.25rem", { lineHeight: "1.6" }],
        xl: ["1.5rem", { lineHeight: "1.4" }],
        "2xl": ["2rem", { lineHeight: "1.25" }],
        "3xl": ["2.75rem", { lineHeight: "1.15" }],
        "4xl": ["4rem", { lineHeight: "1.05" }],
        "5xl": ["6vw", { lineHeight: "1.1" }],
        "6xl": ["9vw", { lineHeight: "1.02" }],
        "7xl": ["13vw", { lineHeight: "0.95" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
        "36": "9rem",
        "44": "11rem",
        "52": "13rem",
        "60": "15rem",
        "72": "18rem",
      },
      zIndex: {
        base: "0",
        card: "10",
        sticky: "50",
        nav: "100",
        cursor: "200",
        loader: "300",
        modal: "400",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        drama: "cubic-bezier(0.76, 0, 0.24, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    },
  },
  plugins: [],
};
export default config;

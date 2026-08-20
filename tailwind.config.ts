import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        coal: "#131316",
        ash: "#1B1B20",
        line: "rgba(255,255,255,0.08)",
        paper: "#F4F4F5",
        mist: "#A1A1AA",
        acid: "#D6FF3F",
        ember: "#FF5C38",
        ice: "#6EE7FF",
        violet: "#C4B5FD",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
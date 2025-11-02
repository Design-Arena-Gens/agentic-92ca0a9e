import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: "#5f9bff",
          violet: "#9a5fff",
          cyan: "#40f9ff",
          lime: "#a8ff3d"
        }
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(159, 102, 255, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050506",
        card: "#09090b",
        cyan: "#22DFFF",
        cyanSoft: "#7FE6FF",
        ember: "#FF7A2F",
      },
      fontFamily: {
        display: ["Archivo", "Helvetica", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        marq: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: { marq: "marq 26s linear infinite" },
    },
  },
  plugins: [],
} satisfies Config;

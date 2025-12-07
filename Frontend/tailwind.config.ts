import type { Config } from "tailwindcss";

const config: Config = {
  // 1. ADD THIS LINE
  darkMode: "class", 
  
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}", // Add lib if you have styles there
  ],
  theme: {
    extend: {
      // You can keep your existing extensions here
    },
  },
  plugins: [],
};
export default config;
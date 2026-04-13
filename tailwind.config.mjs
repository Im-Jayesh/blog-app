/** @type {import('tailwindcss').Config} */
export default {
  // v4 detects content automatically, but we keep this for safety
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
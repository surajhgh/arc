/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef5ff",
          100: "#dbe8ff",
          200: "#b9d0ff",
          300: "#8aafff",
          400: "#5382f8",
          500: "#2e5fde",
          600: "#2349b1",
          700: "#1d3a8b",
          800: "#182f6d",
          900: "#12224d",
        },
        accent: {
          50: "#f4fbfb",
          100: "#e0f4f3",
          200: "#b9e4df",
          300: "#88cdc5",
          400: "#55aea4",
          500: "#379287",
          600: "#29736c",
          700: "#235c57",
          800: "#1f4b47",
          900: "#193b38",
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    'text-green-500',
    'text-cyan-400',
    'text-purple-400',
    'text-white',
    'text-blue-400',
    'text-blue-600',
    'text-blue-500',
    'text-yellow-400',
    'text-orange-500',
    'text-orange-600',
    'text-red-600',
    'text-gray-300',
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        secondary: "#0EA5E9",
      },
    },
  },
  plugins: [],
};

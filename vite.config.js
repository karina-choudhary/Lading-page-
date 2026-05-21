import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 👈 1. यह इम्पोर्ट लाइन जोड़ें

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 2. यह प्लगइन यहाँ एक्टिव करें
  ],
})

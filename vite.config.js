import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/New-Meal-Plan-App/',
  plugins: [react()],
})

import { defineConfig } from 'vitest/config'

// Kept apart from vite.config.js, which needs VITE_API_BASE_URL set.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.{js,jsx}'],
  },
})

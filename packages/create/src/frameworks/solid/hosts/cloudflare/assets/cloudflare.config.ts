import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'tanstack-start-app',
    compatibilityDate: '2025-09-02',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/solid-start/server-entry',
  },
})

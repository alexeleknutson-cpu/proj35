import type { CloudflareConfig } from 'cf/config'

export default {
  worker: {
    name: 'proj35',
    entrypoint: './worker/index.ts',
    compatibilityDate: '2026-12-17',
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
      // API requests go to the Worker; everything else is served from the Vite build.
      runWorkerFirst: ['/api/*'],
    },
    // When the custom domain is ready, add it to your Cloudflare account,
    // then uncomment this and run `npm run deploy`.
    // domains: ['app.example.com'],
  },
} satisfies CloudflareConfig

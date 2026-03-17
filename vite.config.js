import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'MotoHelperAI',
        short_name: 'MotoHelperAI',
        description: 'Twój inteligentny asystent kierowcy — historia VIN, garaż, serwis, wycena AI',
        theme_color: '#1A6FD4',
        background_color: '#F5F8FE',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        lang: 'pl',
        categories: ['automotive', 'utilities', 'lifestyle'],
        icons: [
          { src: 'icons/icon-72.png',   sizes: '72x72',   type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-96.png',   sizes: '96x96',   type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-128.png',  sizes: '128x128', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-144.png',  sizes: '144x144', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-152.png',  sizes: '152x152', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-192.png',  sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-384.png',  sizes: '384x384', type: 'image/png', purpose: 'any maskable' },
          { src: 'icons/icon-512.png',  sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
        shortcuts: [
          { name: 'Sprawdź VIN', short_name: 'VIN Check', description: 'Szybkie sprawdzenie historii pojazdu', url: '/?action=vin', icons: [{ src: 'icons/icon-96.png', sizes: '96x96' }] },
          { name: 'Mój garaż',   short_name: 'Garaż',     description: 'Zarządzaj swoimi pojazdami',          url: '/?action=garage', icons: [{ src: 'icons/icon-96.png', sizes: '96x96' }] },
        ],
        screenshots: [
          { src: 'icons/screenshot-mobile.png', sizes: '390x844', type: 'image/png', form_factor: 'narrow',  label: 'MotoHelperAI Mobile' },
          { src: 'icons/screenshot-desktop.png', sizes: '1280x720', type: 'image/png', form_factor: 'wide',  label: 'MotoHelperAI Desktop' },
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'gstatic-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } }
          }
        ]
      }
    })
  ],
})

// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'goodmoov',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/images/logo.svg' }]
    },
    baseURL: process.env.BASE_URL || '/'
  },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/eslint'],
  vite: {
    plugins: [
      tailwindcss()
    ]
  },
  runtimeConfig: {
    API_KEY: process.env.API_KEY,
    API_TOKEN: process.env.API_TOKEN,
    API_URL: process.env.API_URL,
    public: {
      SITE_URL: process.env.SITE_URL,
      BASE_URL: process.env.BASE_URL
    }
  }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: ['vue3-carousel-nuxt'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  runtimeConfig: {
    API_KEY: process.env.API_KEY,
    API_TOKEN: process.env.API_TOKEN,
    API_URL: process.env.API_URL,
    public: {
      BASE_URL: process.env.BASE_URL,
    }
  },
})

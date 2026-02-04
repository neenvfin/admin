// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@pinia/nuxt'
  ],
  app: {
    pageTransition: {name: 'page', mode: 'out-in'}
  },
  runtimeConfig: {
    public: {
      appBaseUrl: process.env.NUXT_PUBLIC_APP_BASE_URL,
      apiScheme: process.env.NUXT_PUBLIC_API_SCHEME,
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL,
      authBaseUrl: process.env.NUXT_PUBLIC_AUTH_BASE_URL,
      enabledSocialProviders: process.env.NUXT_PUBLIC_ENABLED_SOCIAL_PROVIDERS || '',
      iconLight: process.env.NUXT_PUBLIC_ICON_LIGHT || '/images/icon-light.svg',
      iconDark: process.env.NUXT_PUBLIC_ICON_DARK || '/images/icon-dark.svg',
      logoLight: process.env.NUXT_PUBLIC_LOGO_LIGHT || '/images/logo-light.svg',
      logoDark: process.env.NUXT_PUBLIC_LOGO_DARK || '/images/logo-dark.svg',
      favicon: process.env.NUXT_PUBLIC_FAVICON || '/favicon.ico',
    },
  }
})
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-06-30',
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxtjs/i18n',
  ],
  devtools: {
    enabled: true,
  },
  css: ['~/assets/css/main.css'],
  site: {
    url: 'https://vircoding.github.io/homesphere',
  },
  routeRules: {
    '/': { prerender: true },
    '/docs': { redirect: '/docs/introduction' },
    '/en/docs': { redirect: '/en/docs/introduction' },
  },
  i18n: {
    locales: [
      { code: 'es', name: 'Español', language: 'es-CU' },
      { code: 'en', name: 'English', language: 'en-US' },
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
  },
});

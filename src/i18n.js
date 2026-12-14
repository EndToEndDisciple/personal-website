import { createI18n } from 'vue-i18n'

function loadLocaleMessages () {
  const locales = import.meta.glob('./locales/**/*.json', { eager: true, import: 'default' })
  return Object.fromEntries(
    Object.entries(locales).map(([path, messages]) => [
      path.split('/').pop().replace(/\.json$/, ''),
      messages
    ])
  )
}

const messages = loadLocaleMessages()
const fallbackLocale = import.meta.env.VUE_APP_I18N_FALLBACK_LOCALE || 'en'
const browserLocale = navigator.language.split('-')[0]

export default createI18n({
  legacy: false,
  globalInjection: true,
  locale: import.meta.env.VUE_APP_I18N_LOCALE ||
    (Object.hasOwn(messages, browserLocale) ? browserLocale : fallbackLocale),
  fallbackLocale,
  messages
})

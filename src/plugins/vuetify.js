import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { fa } from 'vuetify/iconsets/fa'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import '@fortawesome/fontawesome-free/css/all.css'

export default createVuetify({
  defaults: {
    VAvatar: { size: 48 },
    VIcon: { class: 'fa-width-auto' }
  },
  goTo: {
    layout: true
  },
  display: {
    thresholds: {
      md: 960,
      lg: 1264,
      xl: 1904,
      xxl: 2560
    }
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi, fa }
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          'app-bar': '#f5f5f5',
          primary: '#1976d2',
          upstream: '#e41770',
          coins: '#066db6'
        },
        variables: {
          'portfolio-icon-opacity': .54,
          'portfolio-field-opacity': .42,
          'app-bar-content-opacity': .87,
          'switch-track-color-opacity': .38
        }
      },
      dark: {
        colors: {
          'app-bar': '#272727',
          primary: '#2196f3',
          surface: '#1e1e1e',
          background: '#424242',
          secondary: '#424242',
          upstream: '#e41770',
          coins: '#066db6'
        },
        variables: {
          'portfolio-icon-opacity': 1,
          'portfolio-field-opacity': .7,
          'app-bar-content-opacity': 1,
          'switch-track-color-opacity': 1
        }
      }
    }
  }
})

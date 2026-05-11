import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import './styles.css'

import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import App from './App.vue'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'diwTheme',
    themes: {
      diwTheme: {
        dark: false,
        colors: {
          primary: '#245b57',
          secondary: '#4a6fa5',
          surface: '#ffffff',
          background: '#f4f7f6',
          success: '#2f855a',
          error: '#c53030',
          warning: '#b7791f',
        },
      },
    },
  },
})

createApp(App).use(vuetify).mount('#app')

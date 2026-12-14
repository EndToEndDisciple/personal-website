import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { createRouter, createWebHashHistory } from 'vue-router'
import Loading from '@/components/Loading.vue'
import i18n from './i18n'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  scrollBehavior: function(to) {
    if(to.hash) {
      const main = document.querySelector('.v-main')
      return {
        el: to.hash,
        // The app bar releases this layout space when scrolling down.
        top: main ? parseFloat(getComputedStyle(main).paddingTop) : 0
      }
    }else {
      return {left: 0, top: 0}
    }
  },
  routes: [{
    path: '/',
    name: 'loading',
    component: Loading
  }, {
    path: '/main',
    name: 'main',
    component: () => import('@/sections/Main.vue')
  }
]
})

createApp(App)
  .use(vuetify)
  .use(router)
  .use(i18n)
  .mount('#app')

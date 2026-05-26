import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createWebHistory, createRouter } from 'vue-router'

import MainMenuView from './pages/MainMenuView.vue'
import TestGyroscope from './pages/TestGyroscope.vue'


const routes = [
  { path: '/', component: MainMenuView },
  { path: '/test-gyroscope', component: TestGyroscope }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

createApp(App).use(router).mount('#app')

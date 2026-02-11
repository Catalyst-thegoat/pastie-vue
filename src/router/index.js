import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import ViewPaste from './views/ViewPaste.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/view/:id', name: 'ViewPaste', component: ViewPaste },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

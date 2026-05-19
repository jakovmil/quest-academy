import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Features from '../views/Features.vue'
import About from '../views/About.vue'
import Investors from '../views/Investors.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/features', component: Features },
  { path: '/about', component: About },
  { path: '/investors', component: Investors },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
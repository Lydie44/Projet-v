import { createRouter, createWebHistory } from 'vue-router'
import Employe from '../components/employe.vue'
import Contrat from '../components/contrat.vue'
import Structure from '../components/structure.vue'

const routes = [
  { path: '/', redirect: '/employe' },
  { path: '/employe', component: Employe },
  { path: '/contrat', component: Contrat },
  { path: '/structure', component: Structure }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router

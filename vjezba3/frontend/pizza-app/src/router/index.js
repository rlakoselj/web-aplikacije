import { createRouter, createWebHistory } from 'vue-router'

import PopisPizza from '../views/PopisPizza.vue'
import DetaljiPizze from '../views/DetaljiPizze.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'popis',
      component: PopisPizza
    },
    {
      path: '/pizze/:naziv',
      name: 'detalji',
      component: DetaljiPizze
    }
  ]
})

export default router
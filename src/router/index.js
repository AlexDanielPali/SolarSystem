import { createRouter, createWebHistory } from 'vue-router'
import PlanetSections from '../components/PlanetSections.vue'
import PlanetDetail from '../components/PlanetDetail.vue'
import { PLANETS } from '../data/planets.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: PlanetSections,
    props: { planets: PLANETS }
  },
  {
    path: '/planet/:id',
    name: 'planet',
    component: PlanetDetail,
    props: route => {
      const planet = PLANETS.find(p => p.id === route.params.id)
      return { planet }
    }
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

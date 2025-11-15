import { createRouter, createWebHistory } from 'vue-router'
import MainView from '@/views/main/MainView.vue'
import Catalog from '@/views/catalog/catalog.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: "MainPage",
      component: MainView
    },
    {
      path: '/catalog',
      name: "CatalogPage",
      component: Catalog
    }
  ],
})

export default router

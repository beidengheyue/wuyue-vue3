import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '五岳文旅｜首页' },
  },
  {
    path: '/mountains',
    name: 'mountains',
    component: () => import('../views/MountainsView.vue'),
    meta: { title: '五岳览胜｜五岳文旅' },
  },
  {
    path: '/mountains/:id',
    name: 'mountain-detail',
    component: () => import('../views/MountainDetailView.vue'),
    meta: { title: '名山详情｜五岳文旅' },
  },
  {
    path: '/culture',
    name: 'culture',
    component: () => import('../views/CultureView.vue'),
    meta: { title: '文化脉络｜五岳文旅' },
  },
  {
    path: '/message',
    name: 'message',
    component: () => import('../views/MessageView.vue'),
    meta: { title: '山水留言｜五岳文旅' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: '页面未找到｜五岳文旅' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title || '五岳文旅'
})

export default router
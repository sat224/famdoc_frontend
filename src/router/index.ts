import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/auth/register',
    name: 'Register',
    component: () => import('../pages/auth/register.vue'),
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: () => import('../pages/auth/login.vue'),
  },
  {
    path: '/dashboard/me',
    name: 'Me',
    component: () => import('../pages/dashboard/me.vue'),
  },
  {
    path: '/dashboard/admin',
    name: 'Admin',
    component: () => import('../pages/dashboard/admin.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from) => {
  const getData = localStorage.getItem('login_status')
  const loginStatus = getData !== null ? JSON.parse(getData) : getData
  if (!loginStatus && to.name !== 'Login' && to.name !== 'Register') {
    return { name: 'Login' }
  }
})

export default router

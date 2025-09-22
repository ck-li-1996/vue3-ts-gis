import { createRouter, createWebHistory } from 'vue-router'
import { asyncRouter, } from './modules'
import whiteRouter from './modules/sys'
import usePermission from '@/hooks/usePermission'
const { hasPermission } = usePermission()
// 动态路由
const permissionRouter = asyncRouter.filter((item) => {
  return hasPermission(item.meta?.role as string)
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...whiteRouter,
    ...permissionRouter,

  ],
})

export default router

import type { AppRouteRecordRaw } from '@/router/types'
const sysRouter: AppRouteRecordRaw = [
  {
    path: '/sys/login',
    name: 'login',
    component: () => import('@/views/sys/login.vue'),
    meta: {
      title: '注册页',
      icon: 'HomeFilled',
      affix: true,
      isHidden: true,
    },
    // meta: {
    //   title: '登录页',
    //   icon: 'HomeFilled',
    //   affix: true,
    // },
  },
  {
    path: '/sys/register',
    name: 'register',
    component: () => import('@/views/sys/register.vue'),
    meta: {
      title: '注册页',
      icon: 'HomeFilled',
      affix: true,
      isHidden: true,
    },
  },
  {
    path: '/sys/error',
    name: 'error',
    component: () => import('@/views/sys/error.vue'),
    meta: {
      title: '注册页',
      icon: 'HomeFilled',
      affix: true,
      isHidden: true,
    },
  }
]
export default sysRouter

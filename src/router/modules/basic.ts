import type { AppRouteRecordRaw } from '@/router/types'
import { isHidden } from 'element-plus/es/components/focus-trap/index.mjs'
const LAYOUT = () => import('@/layouts/index.vue')

const basicRouter: AppRouteRecordRaw = [
  {
    path: '/',
    name: 'home',
    component: LAYOUT,
    redirect: '/dashboard',
    meta: {
      title: '首页',
      icon: 'dashboard',
      affix: true,
      isHidden: true,
      isFinite: true,
    },
  },

  {
    path: '/dashboard',
    name: '看板',
    component: LAYOUT,
    meta: {
      title: '看板',
      icon: 'dashboard',
      affix: true,
      isFinite: true,

    },
    children: [
      {
        path: '/dashboard',
        name: 'dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: {
          title: '首页',
          icon: 'HomeFilled',
          affix: true,
        },
      },
    ]
  },
  {
    path: '/gis',
    name: 'GIS看板',
    component: LAYOUT,
    redirect: '/gis/openlayers',
    meta: {
      title: 'GIS看板',
      icon: 'dashboard',
      affix: true,
      isFinite: true,

    },
    children: [
      {
        path: '/gis/openlayers',
        name: 'openlayerMap',
        component: () => import('@/views/gis/openlayers/index.vue'),
        meta: {
          title: 'openlayer',
          icon: 'HomeFilled',
          affix: true,
        },
      },
      {
        path: '/gis/threeCesium',
        name: 'cesium3d',
        component: () => import('@/views/gis/threeCesium/index.vue'),
        meta: {
          title: 'cesium3d',
          icon: 'cesium3d',
          affix: true,
        },
      },
    ]
  },

]
export default basicRouter

import type { AppRouteModule } from '@/router/type'
const modules = import.meta.glob(['./*.ts', '!./sys.ts'], { eager: true })
const routeModuleList: AppRouteModule[] = []

// 加入到路由集合中
Object.keys(modules).forEach((key) => {
  const mod = modules[key].default || {}
  const modList = Array.isArray(mod) ? [...mod] : [mod]
  routeModuleList.push(...modList)
})

export const asyncRouter = routeModuleList

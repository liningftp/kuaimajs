/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import StringUtils from '@/kuaimajs/utils/StringUtils'

import user from '@/router/routes/base/user'
import business from '@/router/routes/business'

const prefix = '/api'

const routes = {
  value: null
}

export function initRoutes() {
  if (!routes.value) {
    routes.value = {}
    // 给业务路由添加前缀壳
    const list = Object.entries({ ...user.getRoutes(), ...business.getRoutes() })
    for (const [key, route] of list) {
      routes.value[prefix + key] = route
    }
    console.log('@@ routes -> ', routes.value)
  }
}

function getRoutes() {
  if (!routes.value) {
    initRoutes()
  }
  return routes.value
}

// 获取请求路径对应的路由
export function getRoute(url, method) {
  const routes = getRoutes()
  const u = url.split('?')[0].split('#')[0]
  let route = null
  let isMatch = false
  let pathVars = null
  for (const pattern in routes) {
    ({ isMatch, pathVars } = StringUtils.matchUrlPattern(u, pattern))
    if (isMatch) {
      route = routes[pattern][method]
      break
    }
  }
  return { route, pathVars }
}


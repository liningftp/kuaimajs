/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import { createRoutes } from '@/kuaimajs/core/router'

import notes from './notes/notes'

function getRoutes() {
  const routes = {}

  const list = [
    notes,
  ]

  for (const { params, controller } of list) {
    // getPrimaryValue参数，只在create操作时，并且主键非自增型
    const { database, table, requires, coreMethods, customMethods, delayMethodJson, getPrimaryValue } = params

    // 1 预处理自定义控制器方法
    if (customMethods.length) {
      for (const method of customMethods) {
        customMethods[method] = controller[method]
      }
    }

    // 2 处理控制器对象
    const data = createRoutes(database, table, requires, coreMethods, customMethods, delayMethodJson, getPrimaryValue)
    for (const [key, route] of Object.entries(data)) {
      routes[key] = route
    }
  }

  // console.log('@@ routes -> ', routes)

  return routes
}

export default {
  getRoutes,
}

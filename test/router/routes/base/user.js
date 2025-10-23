/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import UserController from '@/controller/base/UserController'

const prefix = '/user'

// 应用路由配置

function getRoutes(database) {

  const routes = {
    // 注册
    [`${prefix}/register`]: {
      'post': {
        requires: [],
        handler: (...args) => UserController.register(...args)
      },
    },

    // 登录
    [`${prefix}/login`]: {
      'post': {
        requires: [],
        handler: (...args) => UserController.login(...args)
      },
    },
  }

  return routes
}

export default {
  getRoutes,
}

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2025-01-01 10:43:15 
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:43:15 
 */

import router from './index'

export default function () {

  const flag = 'kuaimajs'
  const tableName = 'article'
  const coreMethodList = ['create', 'update']
  const customMethodList = {
    'getById': function () {

    }
  }
  const loginMethodName = 'wxlogin'

  const xx = router.createRoutes(flag, tableName, coreMethodList, customMethodList, loginMethodName)

  console.log('@@ router -> ', xx)
}

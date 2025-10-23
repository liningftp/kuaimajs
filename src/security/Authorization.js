/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import { NoViewPermissionException } from '../common/exception/user/PerminssionException'
import ServiceExeption from '../common/exception/ServiceException'
import UserSession from '../security/UserSession'

/**
 * 处理权限
 * @param {*} req 
 * @param {*} res 
 * @param {*} perm 
 * @return {void}
 */
function permission(req, res, perm) {
  const loginUser = UserSession.getLoginUser(req)
  // 判断是否为超级管理员
  const sysUser = loginUser.getUser()
  if (sysUser.isAdmin()) {
    return
  }
  const permissions = loginUser.getPermissions()
  console.log('@@ permissions -> ', permissions)
  console.log('@@ perm -> ', perm)
  if (!permissions.includes(perm)) {
    throw new NoViewPermissionException({
      response: res
    })
  }
}

/**
 * 判断操作者是否有权限修改或者删除product表数据
 * @param {*} req 
 * @param {*} res 
 * @param {*} operatorId 
 * @param {*} productId 
 * @returns 
 */
async function productPermission(req, res, productId, operatorId) {
  const service = new ServiceWorker(res)
  const resData = {
    response: res
  }
  // 查询tarTableName，如果其中的createBy和operatorId一样，认为有权限
  const product = await service.getById('product', productId)
  if (product.createBy == operatorId) {
    return true
  }
  // 通过product的comparny_id，找出company的boss是否是operatorId
  const users = await service.list('weixin_user', {
    companyId: product.companyId,
    type: 'boss'
  })
  if (users.length && user[0].userId == operatorId) {
    return true
  }

  throw new ServiceExeption('你没有产品操作权限', resData)
}

export default {
  permission,
  productPermission,
}

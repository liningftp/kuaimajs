/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com 
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import UserConstants from '../common/constant/UserConstants'
import Service from '../core/service'

/**
 * 校验用户名称是否唯一
 * 
 * @return 结果
 */
async function checkUserNameUnique(userName, userId) {
  const service = new Service()
  const [users, total] = await service.list('weixin_user', {
    userName,
  })
  const user = users[0]
  // 数据库中存在userName，但是其他人的，所以不唯一；如果是自己的，唯一
  if (user && user.userId != userId) {
    return UserConstants.NOT_UNIQUE
  }
  return UserConstants.UNIQUE
}

/**
 * 校验用户电话号码是否唯一
 * @param user 请求信息对象
 * @return {boolean}
 */
async function checkPhoneUnique(phoneNumber, userId) {
  const service = new Service()
  const [users, total] = await service.list('weixin_user', {
    phoneNumber,
  })
  const user = users[0]
  if (user && user.userId != userId) {
    return UserConstants.NOT_UNIQUE
  }
  return UserConstants.UNIQUE
}

/**
 * 校验email是否唯一
 * @param user 请求信息对象
 * @return {boolean}
 */
async function checkEmailUnique(email, userId) {
  const service = new Service()
  const [users, total] = await service.list('weixin_user', {
    email,
  })
  const user = users[0]
  if (user && user.userId != userId) {
    return UserConstants.NOT_UNIQUE
  }
  return UserConstants.UNIQUE
}

export default {
  checkUserNameUnique,
  checkPhoneUnique,
  checkEmailUnique,
}

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import Constants from '@/kuaimajs/common/constant/Constants'
import AjaxResult from '@/kuaimajs/common/AjaxResult'
import JsonWebToken from '@/kuaimajs/security/JsonWebToken'
import util from '@/kuaimajs/utils/util'
import Service from '@/kuaimajs/core/service'
import * as log4js from 'log4js'

const logger = log4js.getLogger()

const { LOGO_HTTP, PHOTO_HTTP } = import.meta.env

const database = 'kuaimajs'
const userTableName = 'sys_user'

async function register(req, res, urlParams, bodyParams, pathVars, bodyRaw) {
  const { userName, password } = bodyParams
  const service = new Service(res, database)

  // 查询userName是否已经存在
  const [_, total] = await service.list(userTableName, [], { userName })
  console.log('### total -> ', total)

  // 已经存在，返回错误
  if (0 < total) {
    return AjaxResult.error(`Error: ${userName} is exists`)
  }

  // 保存账号和密码到数据库
  // retrun ->  ["userId", 10001]
  const result = await service.create(userTableName, [], {
    userName,
    password: util.createMD5(password, 'xyz'),
  })
  return AjaxResult.success(result)
}


/**
 * 微信用户登录
 * @param {*} req 
 * @param {*} res 
 * @param {*} urlParams 
 * @param {*} bodyParams 
 * @param {*} pathVars 
 * @param {*} bodyRaw 
 */
async function login(req, res, urlParams, bodyParams, pathVars, bodyRaw) {
  // 1 请求微信API获取session_key和openid
  const userName = (bodyParams.userName || '').trim()
  const password = (bodyParams.password || '').trim()
  if (!userName || !password) {
    return AjaxResult.error('userName和password不能为空')
  }

  // 2 检查数据库是否存在用户名
  const service = new Service(res, database)
  const [users, total] = await service.list(userTableName, [], {
    userName,
  })

  // 3 不存在，就创建一个存入数据库
  let user = users[0]
  if (!user) {
    return AjaxResult.error(`Error: 用户名${userName}不存在`)
  }

  // 4 密码错误
  if (user.password != util.createMD5(password, 'xyz')) {
    return AjaxResult.error('Error: 密码错误')
  }

  return createInitData(user)
}

// 创建登录或者刷新token时，返回的数据
async function createInitData(user) {
  // 1 返回用户信息
  const data = {
    userId: user.userId,
  }
  const ajax = AjaxResult.success(data)

  // 2 创建jwtoken
  const token = util.createUUID() // 生成令牌
  const jwtoken = JsonWebToken.createJsonWebToken(token, {
    userId: user.userId,
  })
  ajax.put(Constants.TOKEN, jwtoken)
  ajax.put('config', {
    LOGO_HTTP,
    PHOTO_HTTP,
  })
  return ajax
}

export default {
  register,
  login,
}

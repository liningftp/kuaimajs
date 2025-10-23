/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import bowser from 'bowser'
import SecurityConstants from '../common/constant/SecurityConstants'
import CacheConstants from '../common/constant/CacheConstants'
import TimeUnit from '../common/constant/TimeUnit'
import util from '../utils/util'
import redisCache from '../stores/redisCache'
import JsonWebToken from '../security/JsonWebToken'

const expireTime = 30
const MILLIS_SECOND = 1000
const MILLIS_MINUTE = 60 * MILLIS_SECOND

/**
 * 设置用户身份信息
 */
function setLoginUser(loginUser, request, token) {
  setUserAgent(loginUser, request)
  loginUser.setToken(token)
  loginUser.setLoginTime(Date.now())
  loginUser.setExpireTime(loginUser.getLoginTime() + expireTime * MILLIS_MINUTE)
  // 缓存loginUser
  const userKey = getUserKey(loginUser.getToken())
  redisCache.setCacheObject(userKey, loginUser, expireTime, TimeUnit.MINUTES)
}

/**
 * 将浏览器信息设置到loginUser对象中
 * 
 * @param loginUser 登录信息
 */
function setUserAgent(loginUser, request) {
  const ip = request.headers['x-real-ip'] || request.headers['x-forwarded-for'] || request.connection.remoteAddress
  // console.log('@@ ip -> ', ip)
  loginUser.setIpaddr(ip)
  // loginUser.setLoginLocation(AddressUtils.getRealAddressByIP(ip))
  const userAgent = bowser.getParser(request.headers['user-agent'])
  loginUser.setBrowser(userAgent.getBrowser().name)
  loginUser.setOS(userAgent.getOS().name)
}

/**
 * 在redis中缓存user信息的key
 * @param {*} token 
 * @returns 
 */
function getUserKey(token) {
  return CacheConstants.LOGIN_TOKEN_KEY + token
}

/**
 * 获取用户身份信息
 * 
 * @return 用户信息
 */
function getLoginUser(request) {
  // 获取请求携带的令牌
  const jwt = JsonWebToken.fetchJsonWebToken(request)
  if (jwt) {
    try {
      // 解析对应的权限以及用户信息
      const { token } = JsonWebToken.parseJsonWebToken(jwt)
      const userKey = getUserKey(token)
      const user = redisCache.getCacheObject(userKey)
      return user
    }
    catch (e) {
      log.error("获取用户信息异常'{}'", e.getMessage())
    }
  }
  return null
}

/**
 * 删除用户身份信息
 */
function removeLoginUser(loginUser) {
  const token = loginUser.getToken()
  console.log('@@ token -> ', token)
  if (token) {
    const userKey = getUserKey(token)
    redisCache.deleteObject(userKey)
  }
}

export default {
  getLoginUser,
  setLoginUser,
  removeLoginUser,
}

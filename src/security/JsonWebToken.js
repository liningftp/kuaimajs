/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import jwt from 'jsonwebtoken'
import SecurityConstants from '../common/constant/SecurityConstants'
import Constants from '../common/constant/Constants'

/**
 * 创建令牌
 * 
 * @param loginUser 用户信息
 * @return 令牌
 */
function createJsonWebToken(token, data) {
  const claims = {
    [Constants.LOGIN_USER_KEY]: { token, data }
  }
  return jwt.sign(claims, SecurityConstants.JWT_SECURITY_KEY)
}

/**
 * 获取请求token
 *
 * @param request
 * @return { String } jwt
 */
function fetchJsonWebToken(request) {
  const authorization = request.headers['authorization'] || ''
  return authorization.replace(Constants.TOKEN_PREFIX, '')
}

/**
 * 从令牌中获取数据声明
 *
 * @param jwtoken 令牌
 * @return token
 */
function parseJsonWebToken(jwtoken) {
  const claims = jwt.verify(jwtoken, SecurityConstants.JWT_SECURITY_KEY)
  return claims[Constants.LOGIN_USER_KEY]
}

function getData(req) {
  const jwtoken = fetchJsonWebToken(req)
  if (!jwtoken) {
    return {}
  }
  const claims = parseJsonWebToken(jwtoken)
  return claims.data
}

export default {
  createJsonWebToken,
  fetchJsonWebToken,
  parseJsonWebToken,
  getData,
}

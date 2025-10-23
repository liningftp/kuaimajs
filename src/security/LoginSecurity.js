/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import UserConstants from '../common/constant/UserConstants'
import UserNotFoundException from '../common/exception/user/UserNotFoundException'
import UserNotExistsException from '../common/exception/user/UserNotExistsException'
import UserSession from '../security/UserSession'
import JsonWebToken from '../security/JsonWebToken'

/**
 * 检查用户的jwt
 * @param {*} req 
 */
function checkLogin(req, res) {
  const { userId } = JsonWebToken.getData(req)
  if (!userId) {
    throw new UserNotFoundException({
      response: res
    })
  }


  // const loginUser = UserSession.getLoginUser(req)
  // console.log('@@ src/security/LoginSecurity.js :: checkLogin, loginUser -> ', loginUser)
  // if (!loginUser) {
  //   throw new UserNotFoundException({
  //     response: res
  //   })
  // }
  // return loginUser
}

/**
 * 检查微信用户是否登录
 * @param {*} req 
 * @param {*} res 
 */
function checkWxLogin(req, res) {
  const { openid, userId } = JsonWebToken.getData(req)
  // console.log('@@ checkWxLogin -> ', { openid, userId })
  if (!openid || !userId) {
    throw new UserNotFoundException({
      response: res
    })
  }
  return userId
}

// 验证码检测
function validateCaptcha(code, uuid, resData) {
  const verifyKey = CacheConstants.CAPTCHA_CODE_KEY + uuid
  const captcha = redisCache.getCacheObject(verifyKey)

  if (captcha == null) {
    throw new CaptchaExpireException(resData)
  }

  // 因为验证码只使用一次，所以验证后就要删除
  redisCache.deleteObject(verifyKey)

  if (code != captcha) {
    throw new CaptchaException(resData)
  }
}

// 用户名和密码长度检测
function loginPreCheck(username, password, resData) {
  // 用户名或密码为空 错误
  if (!username || !password) {
    throw new UserNotExistsException(resData)
  }

  // 用户名不在指定范围内 错误
  if (username.length < UserConstants.USERNAME_MIN_LENGTH || username.length > UserConstants.USERNAME_MAX_LENGTH) {
    throw new UserPasswordNotMatchException(resData)
  }

  // 密码如果不在指定范围内 错误
  if (password.length < UserConstants.PASSWORD_MIN_LENGTH || password.length > UserConstants.PASSWORD_MAX_LENGTH) {
    throw new UserPasswordNotMatchException(resData)
  }

  // // IP黑名单校验
  // const blackStr = configService.selectConfigByKey("sys.login.blackIPList");
  // if (IpUtils.isMatchedIp(blackStr, IpUtils.getIpAddr())) {
  //     AsyncManager.me().execute(AsyncFactory.recordLogininfor(username, Constants.LOGIN_FAIL, MessageUtils.message("login.blocked")));
  //     throw new BlackListException();
  // }
}

export default {
  checkLogin,
  checkWxLogin,
  validateCaptcha,
  loginPreCheck,
}

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import crypto from 'crypto'
import SecurityConstants from '../common/constant/SecurityConstants'

class SecurityUtils {

  static encryptPassword(password) {
    const md5 = crypto.createHash("sha256")
    return md5.update(password + SecurityConstants.PASSWORD_SALT).digest("hex")
  }

  /**
   * 判断密码是否相同
   *
   * @param {String} rawPassword 真实密码
   * @param {String} encodedPassword 加密后字符
   * @return {boolean} 结果
   */
  static matchesPassword(rawPassword, encodedPassword) {
    return SecurityUtils.encryptPassword(rawPassword) == encodedPassword
  }

}

export default SecurityUtils

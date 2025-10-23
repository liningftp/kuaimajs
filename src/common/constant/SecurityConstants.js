/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

class SecurityConstants {

  /**
   * 密码加密密钥
   */
  static PASSWORD_SALT = 'asdfjkl;'

  /**
   * token密钥
   */
  static JWT_SECURITY_KEY = 'ilove996'

  /**
   * token有效期（分钟）
   */
  static JWT_EXPIRATION = 30
}

export default SecurityConstants

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

class BaseException extends Error {

  module = ''
  code = ''
  args = null

  /**
   * 
   * @param {*} module 'user', 'file', ..
   * @param {*} code 'user.not.exists'
   * @param {*} args null
   * @param {*} message ''
   */
  constructor(module, code, args, message) {
    super(message)

    this.module = module
    this.code = code
    this.args = args
  }
}

export default BaseException

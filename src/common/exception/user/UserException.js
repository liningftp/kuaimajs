/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import BaseException from '../base/BaseException'

/**
 * 用户信息异常类
 * 
 */
class UserException extends BaseException {
  constructor(code, args) {
    super("user", code, args, null)
  }
}

export default UserException

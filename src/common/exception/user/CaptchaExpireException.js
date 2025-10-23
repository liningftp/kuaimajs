/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import UserException from './UserException'

class CaptchaExpireException extends UserException {

  constructor(data) {
    super("user.jcaptcha.expire", data, null)
  }

}

export default CaptchaExpireException

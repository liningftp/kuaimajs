/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

class ServiceException extends Error {

  module = 'service'

  messge = ''
  args = null

  constructor(message, args) {
    super(message)

    this.message = message
    this.args = args
  }

}

export default ServiceException

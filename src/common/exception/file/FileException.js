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
 * 文件信息异常类
 * 
 */
class FileException extends BaseException {

  /**
   * 
   * @param {String} code 
   * @param {Array} args 
   */
  constructor(code, args) {
    super("file", code, args, null);
  }

}

export default FileException

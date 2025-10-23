/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import FileException from './FileException'

/**
 * 文件名称超长限制异常类
 * 
 */
class FileNameLengthLimitExceededException extends FileException {

  constructor(defaultFileNameLength) {
    super("upload.filename.exceed.length", defaultFileNameLength)
  }

}

export default FileNameLengthLimitExceededException

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

/**
 * 文件上传异常类
 * 
 */
class FileUploadException extends Error {

  constructor(msg) {
    super(msg)
  }

}

export default FileUploadException

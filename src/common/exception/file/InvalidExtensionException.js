/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import FileUploadException from './FileUploadException'

/**
 * 文件上传 误异常类
 * 
 */
export class InvalidExtensionException extends FileUploadException {

  allowedExtension = [];
  extension = '';
  filename = '';

  /**
   * @param {String[]} allowedExtension 
   * @param {String} extension 
   * @param {String} filename 
   */
  constructor(allowedExtension, extension, filename) {
    const msg = "文件[" + filename + "]后缀[" + extension + "]不正确，请上传" + allowedExtension.join(', ') + "格式"
    super(msg)
    this.allowedExtension = allowedExtension;
    this.extension = extension;
    this.filename = filename;
  }

}

export class InvalidImageExtensionException extends InvalidExtensionException {
  static serialVersionUID = 1;

  /**
   * @param {String[]} allowedExtension
   * @param {String} extension
   * @param {String} filename
   */
  constructor(allowedExtension, extension, filename) {
    super(allowedExtension, extension, filename);
  }
}

export class InvalidFlashExtensionException extends InvalidExtensionException {
  static serialVersionUID = 1;

  /**
   * @param {String[]} allowedExtension
   * @param {String} extension
   * @param {String} filename
   */
  constructor(allowedExtension, extension, filename) {
    super(allowedExtension, extension, filename);
  }
}

export class InvalidMediaExtensionException extends InvalidExtensionException {
  static serialVersionUID = 1;

  /**
   * @param {String[]} allowedExtension
   * @param {String} extension
   * @param {String} filename
   */
  constructor(allowedExtension, extension, filename) {
    super(allowedExtension, extension, filename);
  }
}

export class InvalidVideoExtensionException extends InvalidExtensionException {
  static serialVersionUID = 1;

  /**
   * @param {String[]} allowedExtension
   * @param {String} extension
   * @param {String} filename
   */
  constructor(allowedExtension, extension, filename) {
    super(allowedExtension, extension, filename);
  }
}

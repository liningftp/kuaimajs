/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com
 * @Last Modified time: 2025-10-21 12:00:00
 */

class MimeTypeUtils {
  static IMAGE_PNG = "image/png"

  static IMAGE_JPG = "image/jpg"

  static IMAGE_JPEG = "image/jpeg"

  static IMAGE_BMP = "image/bmp"

  static IMAGE_GIF = "image/gif"

  static IMAGE_WEBP = "image/webp"

  static IMAGE_XICON = "image/x-icon"

  static FILE_CSS = 'text/css'

  static FILE_JS = 'text/javascript'

  static IMAGE_EXTENSION = ["bmp", "gif", "jpg", "jpeg", "png", "webp"]

  static FILE_EXTENSION = ["css", "js"]

  static FLASH_EXTENSION = ["swf", "flv"]

  static MEDIA_EXTENSION = ["swf", "flv", "mp3", "wav", "wma", "wmv", "mid", "avi", "mpg", "asf", "rm", "rmvb"]

  static VIDEO_EXTENSION = ["mp4", "avi", "rmvb"]

  // 允许上传的格式
  static DEFAULT_ALLOWED_EXTENSION = [
    // 图片
    "bmp", "gif", "jpg", "jpeg", "png", "webp",
    // word excel powerpoint
    "doc", "docx", "xls", "xlsx", "ppt", "pptx", "html", "htm", "txt",
    // 压缩文件
    "rar", "zip", "gz", "bz2",
    // 视频格式
    "mp4", "avi", "rmvb",
    // pdf
    "pdf"
  ]

  static getExtension(prefix) {
    switch (prefix) {
      case MimeTypeUtils.IMAGE_PNG:
        return "png";
      case MimeTypeUtils.IMAGE_JPG:
        return "jpg";
      case MimeTypeUtils.IMAGE_JPEG:
        return "jpeg";
      case MimeTypeUtils.IMAGE_BMP:
        return "bmp";
      case MimeTypeUtils.IMAGE_GIF:
        return "gif";
      case MimeTypeUtils.IMAGE_WEBP:
        return "webp";
      case MimeTypeUtils.IMAGE_XICON:
        return "ico";
      case MimeTypeUtils.FILE_CSS:
        return "css";
      case MimeTypeUtils.FILE_JS:
        return "js";
      default:
        return "";
    }
  }

  static getMimetype(extension) {
    switch (extension.toLowerCase()) {
      case 'png':
        return MimeTypeUtils.IMAGE_PNG
      case 'jpg':
        return MimeTypeUtils.IMAGE_JPG
      case 'jpeg':
        return MimeTypeUtils.IMAGE_JPEG
      case 'bmp':
        return MimeTypeUtils.IMAGE_BMP
      case 'gif':
        return MimeTypeUtils.IMAGE_GIF
      case 'webp':
        return MimeTypeUtils.IMAGE_WEBP
      case 'ico':
        return MimeTypeUtils.IMAGE_XICON
      case 'css':
        return MimeTypeUtils.FILE_CSS
      case 'js':
        return MimeTypeUtils.FILE_JS
      default:
        return ""
    }
  }
}

export default MimeTypeUtils

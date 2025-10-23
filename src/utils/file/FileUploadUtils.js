/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import fs from 'fs'
import path from 'path'
import { nanoid } from 'nanoid'
import ImageUtils from './ImageUtils'
import FileUtils from './FileUtils'
import MimeTypeUtils from './MimeTypeUtils'
import DateUtils from '../DateUtils'
import StringUtils from '../StringUtils'
import Constants from '../../common/constant/Constants'
import {
  InvalidExtensionException,
  InvalidImageExtensionException,
  InvalidFlashExtensionException,
  InvalidMediaExtensionException,
  InvalidVideoExtensionException
} from '../../exception/file/InvalidExtensionException'
import FileNameLengthLimitExceededException from '../../exception/file/FileNameLengthLimitExceededException'
import FileSizeLimitExceededException from '../../exception/file/FileSizeLimitExceededException'

/**
 * MultipartFile file 对象结构 
  {
    size: number, // how many bytes of the file have been written to disk yet.
    filepath: string, // The path this file is being written to.
    originalFilename: string, // The name this file had according to the uploading client.
    newFilename: string, // calculated based on options provided
    mimetype: string, // The mime type of this file, according to the uploading client.
    mtime: Date, // A Date object (or `null`) containing the time this file was last written to.
    hashAlgorithm: false, | 'sha1' | 'md5' | 'sha256'
    hash: string, 
  }
 */

/**
 * 文件上传工具类
 *
 */

/**
 * 默认大小 50M
 */
const DEFAULT_MAX_SIZE = 50 * 1024 * 1024

/**
 * 默认的文件名最大长度 100
 */
const DEFAULT_FILE_NAME_LENGTH = 100

/**
 * 文件上传
 * @param {String} baseDir 相对应用的基目录
 * @param {String} thumbBaseDir 相对应用的基目录
 * @param {MultipartFile} file 上传的文件
 * @param {Array[String]} allowedExtension 上传文件类型
 * @return {String} 返回上传成功的网址相对路径（逻辑路径）
 */
async function upload(baseDir, thumbBaseDir, file, allowedExtension, thumbSizes) {
  if (file.originalFilename > DEFAULT_FILE_NAME_LENGTH) {
    throw new FileNameLengthLimitExceededException(DEFAULT_FILE_NAME_LENGTH)
  }

  // 判断文件是否允许
  assertAllowed(file, allowedExtension)

  // 构建新的文件名
  const { datePath, fileName } = extractFilename(file.originalFilename)
  // console.log('@@ fileName -> ', fileName)
  // 获取物理存储路径
  const absPath = getAbsoluteFile(baseDir, datePath, fileName)
  const thumbAbsPath = getAbsoluteFile(thumbBaseDir, datePath, fileName)
  // console.log('@@ absPath -> ', absPath)

  fs.writeFileSync(absPath, file.fileContent)
  await ImageUtils.resizeAndCrop(absPath, thumbAbsPath, thumbSizes[0] || 300, thumbSizes[1] || 200)

  return { datePath, fileName }
}

/**
 * 根据不同的尺寸保存图片
 * @param {*} baseDir 
 * @param {*} file 
 * @param {*} allowedExtension 
 * @param {*} fullName 
 * @param {*} targetSizes 
 * @returns 
 */
async function savePhotoBySizes(baseDir, file, allowedExtension, fullName, targetSizes) {
  if (file.originalFilename > DEFAULT_FILE_NAME_LENGTH) {
    throw new FileNameLengthLimitExceededException(DEFAULT_FILE_NAME_LENGTH)
  }

  // 判断文件是否允许
  assertAllowed(file, allowedExtension)

  // 获取扩展名
  const extension = FileUtils.getExtension(file.originalFilename)

  const targetRes = {}
  // 保存原图
  const fullFilePath = getAbsoluteFile(baseDir, '', fullName + '.' + extension)
  fs.writeFileSync(fullFilePath, file.fileContent)
  targetRes.full = fullName + '.' + extension

  // 根据目标尺寸保存相应尺寸图
  for (const { name, size } of targetSizes) {
    const fileName = name + '.' + extension
    const sizeFilePath = getAbsoluteFile(baseDir, '', fileName)
    await ImageUtils.resizeAndCrop(fullFilePath, sizeFilePath, size[0] || 300, size[1] || 200)
    targetRes[name] = fileName
  }
  return targetRes
}

/**
 * 文件大小校验
 *
 * @param {MultipartFile} file 上传的文件
 * @param {Array[String]} allowedExtension
 * @return {void}
 */
function assertAllowed(file, allowedExtension) {
  // 检验尺寸
  const size = file.size
  if (size > DEFAULT_MAX_SIZE) {
    throw new FileSizeLimitExceededException(DEFAULT_MAX_SIZE)
  }

  // 检验扩展名
  const fileName = file.originalFilename
  const extension = FileUtils.getExtension(fileName)
  // console.log('@@ extension -> ', extension)
  if (allowedExtension != null && !isAllowedExtension(extension, allowedExtension)) {
    // console.log('@@ allowedExtension -> ', allowedExtension)
    // console.log('@@ MimeTypeUtils.IMAGE_EXTENSION -> ', MimeTypeUtils.IMAGE_EXTENSION)
    if (allowedExtension == MimeTypeUtils.IMAGE_EXTENSION) {
      throw new InvalidImageExtensionException(allowedExtension, extension, fileName)
    }
    else if (allowedExtension == MimeTypeUtils.FLASH_EXTENSION) {
      throw new InvalidFlashExtensionException(allowedExtension, extension, fileName)
    }
    else if (allowedExtension == MimeTypeUtils.MEDIA_EXTENSION) {
      throw new InvalidMediaExtensionException(allowedExtension, extension, fileName)
    }
    else if (allowedExtension == MimeTypeUtils.VIDEO_EXTENSION) {
      throw new InvalidVideoExtensionException(allowedExtension, extension, fileName)
    }
    else {
      throw new InvalidExtensionException(allowedExtension, extension, fileName)
    }
  }
}

/**
 * 判断MIME类型是否是允许的MIME类型
 *
 * @param {String} extension
 * @param {Array[String]} allowedExtension
 * @return {boolean}
 */
function isAllowedExtension(extension, allowedExtension) {
  return allowedExtension
    .map(item => item.toLowerCase())
    .includes(extension.toLowerCase())
}

/**
 * 生成新的文件名，并带上日期目录
 * @params {MultipartFile} file
 * @return {String} 20240615/srhfmucuno224yrkcvnql.png
 */
function extractFilename(originalFilename) {
  const datePath = DateUtils.datePath()
  const seq = nanoid().replace(/-/g, '').toLowerCase()
  const extension = FileUtils.getExtension(originalFilename)
  // return `${datePath}/${seq}.${extension}`
  return {
    datePath,
    fileName: `${seq}.${extension}`,
  }
}

/**
 * 获取文件的绝对路径
 * @param {String} uploadDir
 * @param {String} fileName
 * @param {String} fileName
 * @return {File}
 */
function getAbsoluteFile(uploadDir, datePath, fileName) {
  // 拼接文件的绝对路径
  const absolutePath = path.join(uploadDir, datePath, fileName)
  // 检查文件所在的目录是否存在,如果不存在则创建目录
  const dirName = path.dirname(absolutePath)
  if (!fs.existsSync(dirName)) {
    fs.mkdirSync(dirName, { recursive: true })
  }
  return absolutePath
}

export default {
  upload,
  savePhotoBySizes,
  extractFilename,
  getAbsoluteFile,
}

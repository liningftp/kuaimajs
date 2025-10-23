/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import fs from 'fs'
import path from 'path'

// 读取商户私钥 - 需要替换为你的私钥路径
const certDir = path.resolve(import.meta.dirname, 'cert')
const database = JSON.parse(fs.readFileSync(path.join(certDir, 'config', 'database.json')))

/**
 * 时区 
 */
export const CURRENT_TIMEZONE = 'Asia/Shanghai'

export const COOKIE_PEROID = 24 * 3600 * 1000

/**
 * 本服务器信息
 */
export const HOST_NAME = '127.0.0.1'
export const LISTEN_PORT = 6080

/**
 * 数据库表路径
 */
export const SQL_TABLE_PATH = 'helpers/postgresql/table'

/**
 * 数据库信息
 */
export const DATABASE_LIST = database
export const DATABASE_USER = 'kuaimajs'

/**
 * 资源目录
 */
export const BASE_PATH = '..' // 相对于执行文件main.js的位置，可以通过path.resolve(import.meta.url, BASE_PATH)来获取资源目录的绝对路径
export const IMPORT_PATH = 'import'
export const AVATAR_PATH = 'avatar'
export const DOWNLOAD_PATH = 'download'
export const UPLOAD_PATH = 'upload'
export const LOGO_PATH = 'logo'
export const LOGO_THUMB_PATH = 'logo_thumb'
export const LOGO_THUMB_SIZES = [200, 200]

export const GOODS_PHOTO_TYPE = 'goods_photo'
export const QRCODE_PHOTO_TYPE = 'qrcode_photo'
export const ARTICLE_PHOTO_ROOT = 'article_photo'
export const ENTERPRISE_PHOTO_ROOT = 'enterprise_photo'
export const EXHIBITION_ARTICLE_PHOTO_TYPE = 'exhibition_article_photo'
export const PHOTO_PATH = 'photo'
export const PHOTO_THUMB_PATH = 'photo_thumb'
export const PHOTO_THUMB_SIZES = [320, 240]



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
import { v4 as uuidv4 } from 'uuid'
import crypto from 'crypto'
import moment from 'moment-timezone'
import Snowflake from './snowflake'
import { customAlphabet } from 'nanoid'
import { uuidv7 } from 'ai-uuid-v7'

export const __dirname = import.meta.dirname

export function fileLoader(filePath) {
  const content = fs.readFileSync(filePath)
  return content.toString()
}

const snowflake = new Snowflake({ machineId: 123 })


/**
 * 获取请求头中的 cookie
 * @param {HttpRequest} req 
 */
function getCookies(req) {
  const cookieHeader = req.headers.cookie
  if (cookieHeader) {
    // 解析 cookie 字符串为对象
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split('=');
      acc[key] = value;
      return acc;
    }, {});

    return cookies
  } else {
    return {}
  }
}

function createMD5(content, salt) {
  salt = salt || ''
  const md5 = crypto.createHash('md5')
  return md5.update(salt + content + salt).digest('hex')
}

function createUUID() {
  const randomBytes = crypto.randomBytes(16)
  return uuidv4({
    random: randomBytes
  }).replace(/-/g, '')
}

function getMillSeconds(count, unit) {
  unit = (unit || '').toLocaleLowerCase()

  let u = 1
  switch (unit) {
    case 's':
      u = 1000
      break
    case 'm':
      u = 60 * 1000
      break
    case 'h':
      u = 3600 * 1000
      break
    case 'd':
      u = 24 * 3600 * 1000
      break
    case 'ms':
    default:
      u = 1
  }

  return count * u
}

// 让字符串首字母大写
function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1)
}

// 创建ID
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const nanoid = customAlphabet(alphabet, 8)

// 创建文章ID
function createArticleId() {
  return 'ART' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建产品ID
function createProductId() {
  return 'PRODUCT' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建图片ID
function createPhotoId() {
  return 'PHOTO' + uuidv7.generate().replace(/-/g, '')
}

// 创建笔记ID
function createNotesId() {
  return 'NOTE' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建点赞ID
function createNotesLikesId() {
  return 'NOTE_LIKE_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建收藏ID
function createNotesFavoritesId() {
  return 'NOTE_FAVORITE_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建笔记查看ID
function createNotesViewsId() {
  return 'NOTE_VIEW_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建评论ID
function createNotesCommentsId() {
  return 'NOTE_COMMENT_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建评论点赞ID
function createNotesCommentsLikesId() {
  return 'NOTE_COMMENT_LIKE_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建关注ID
function createFollowId() {
  return 'FOLLOW_' + moment.tz('Asia/Shanghai').format('yyyyMMDD') + nanoid()
}

// 创建订单号
function createOrderId() {
  return `${snowflake.generate()}`
}

export default {
  createMD5,
  createUUID,
  getCookies,
  getMillSeconds,
  capitalize,
  createArticleId,
  createProductId,
  createPhotoId,
  createNotesId,
  createNotesViewsId,
  createNotesLikesId,
  createNotesFavoritesId,
  createNotesCommentsId,
  createNotesCommentsLikesId,
  createFollowId,
  createOrderId,
}


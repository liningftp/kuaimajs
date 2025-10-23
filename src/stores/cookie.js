/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

/**
 * 给前端设置token，并提供后台对token的管理方法
 */

import { COOKIE_PEROID } from '../config'

/**
 * {
 *   token -> {
 *    tm,
 *    captcah
 *   }, ..
 * }
 */
const data = new Map()

/**
 * cookie有效期操作
 */
function set(token) {
  const tm = Date.now() + COOKIE_PEROID // 24个小时
  data.set(token, { tm })
}

function has(token) {
  return data.has(token)
}

function timeout(token) {
  if (has(token)) {
    const { tm } = data.get(token)
    return tm < Date.now()
  }
  return false
}

function remove(token) {
  if (has(token)) {
    data.delete(token)
  }
}

function canRefresh(token) {
  if (has(token)) {
    const { tm } = data.get(token)
    // 剩余有效期的2倍 < 完整有效期，说明有效期已经过半，需要刷新
    return 2 * (Date.now() - tm) < COOKIE_PEROID
  }
  return false
}

/**
 * 随机验证码操作
 */
function setCaptcha(token, captcha) {
  if (has(token)) {
    const item = data.get(token)
    item.captcha = captcha
    return true
  }
  return false
}

function getCaptcha(token) {
  if (has(token)) {
    const { captcha } = data.get(token)
    return captcha
  }
  return ''
}

function removeCaptcha(token) {
  if (has(token)) {
    const { tm } = data.get(token)
    data.set(token, { tm })
    return true
  }
  return false
}

export default {
  set,
  has,
  timeout,
  remove,
  canRefresh,
  setCaptcha,
  getCaptcha,
  removeCaptcha,
}

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import util from '../utils/util'

const map = new Map()

/**
 * 
 * @param {*} key 
 * @param {*} value 
 * @param {Number} exp  
 * @param {String} unit 'ms', 's', 'm', 'h', 'd' 
 */
function setCacheObject(key, value, exp, unit) {
  const u = util.getMillSeconds(exp, unit)

  exp = Date.now() + exp * u
  map.set(key, { value, exp })
}

function getCacheObject(key) {
  const item = map.get(key)
  if (!item) {
    return null
  }

  const { value, exp } = item
  if (exp < Date.now()) {
    deleteObject(key)
    return null
  }

  return value
}

function deleteObject(key) {
  if (map.has(key)) {
    map.delete(key)
  }
}

export default {
  setCacheObject,
  getCacheObject,
  deleteObject,
}
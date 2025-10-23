/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

function wrapper(data, fail, msg) {
  const result = {
    code: fail ? -1 : 0,
    data,
    msg: msg || '',
  }
  return JSON.stringify(result)
}

// 处理图片类型
const imageType = {
  'jpg': 'image/jpeg',
  'jpeg': 'image/jpeg',
  'png': 'image/png',
  'gif': 'image/gif',
  'bmp': 'image/bmp',
  'webp': 'image/webp',
  'svg': 'image/svg+xml',
}

function image(res, type, data, fail, msg) {
  const content = wrapper(data, fail, msg)
  res.setHeader('Content-Type', (imageType[type] || 'text/html') + '; charset=utf-8')
  res.end(content)
}

// 处理文本类型
const textType = {
  'plain': 'text/plain',
  'html': 'text/html',
  'css': 'text/css',
  'javascript': 'text/javascript',
  'json': 'application/json',
  'xml': 'application/xml',
}
function text(res, type, data, fail, msg) {
  const content = wrapper(data, fail, msg)
  res.setHeader('Content-Type', (textType[type] || 'text/plain') + '; charset=utf-8')
  res.end(content)
}

function json(res, data) {
  const content = JSON.stringify(data)
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(content)
}

export default {
  image,
  text,
  json,
}

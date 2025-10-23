/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

/**
 * 获取文件的基本名称
 * '/a/b/c.jpg' | 'c.jpg' => 'c'
 * @param {*} filename 
 * @returns 
 */
function getBaseName(filename) {
  return filename.split('/').pop().split('.').slice(0, -1)[0]
}


/**
 * 获取文件名称
 * 
 */
function getName(fileName) {
  if (!fileName) {
    return null
  }
  const lastUnixPos = fileName.lastIndexOf('/')
  const lastWindowsPos = fileName.lastIndexOf('\\')
  const index = Math.max(lastUnixPos, lastWindowsPos)
  return fileName.substring(index + 1)
}


/**
 * 获取文件名的后缀
 * '/a/b/c.jpg' | 'c.jpg' => 'jpg'
 * @param {*} filename 
 * @returns 
 */
function getExtension(filename) {
  return filename.split('.').slice(1).pop() || ''
}

export default {
  getBaseName,
  getName,
  getExtension,
}
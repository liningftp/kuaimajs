/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

// 项目根目录
let rootPath = ''
export function setRootPath(root) {
  rootPath = root
}
export function getRootPath() {
  return rootPath
}

// 项目配置
const config = {}
export function setConfig(conf) {
  Object.assign(config, conf)
}
export function getConfig() {
  return config
}
/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import util from './util'

function createArticleId() {
  const id = util.createArticleId()
  console.log('@@ createArticleId() -> ', id)
}

function createProductId() {
  const id = util.createProductId()
  console.log('@@ createProductId() -> ', id)
}

function createPhotoId() {
  const id = util.createPhotoId()
  console.log('@@ createPhotoId() -> ', id)
}

export default function () {
  createArticleId()
  createProductId()
  // createPhotoId()
}

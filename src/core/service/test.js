/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import Service from './index'

async function exhibitionArticle() {
  const service = new Service()

  const queryParams = {
    'checkPhotoTraceIdJson': '100'
  }
  const [rows, total] = await service.list('exhibition_article', [], queryParams, null)
  const { exhibArtId, checkPhotoTraceIdJson } = rows[0]
  console.log('@@ checkPhotoTraceIdJson -> ', checkPhotoTraceIdJson)

  // 修改
  checkPhotoTraceIdJson['100'] = 'y'
  const bodyParams = {
    exhibArtId,
    checkPhotoTraceIdJson,
  }
  const result = await service.update('exhibition_article', [], bodyParams)
  console.log('@@ result -> ', result)
}

async function getLatest() {
  const service = new Service()

  const tableName = 'article'
  const restricts = []
  const count = 10
  const result = await service.getLatest(tableName, restricts, count, null)
  console.log('@@ result -> ', result)
}

async function getMostByColumn() {
  const service = new Service()

  const tableName = 'article'
  const restricts = []
  const amount = 10
  const result = await service.getMostByColumn(tableName, restricts, 'viewCount', amount, null)
  console.log('@@ result -> ', result)
}

async function getGroupByColumn() {
  const service = new Service()

  const tableName = 'article'
  const restricts = []
  const byField = 'catalog_id'
  const topCount = 10
  const result = await service.getGroupByColumn(tableName, restricts, byField, topCount, null)
  console.log('@@ result -> ', result)
}

export default async function () {
  // exhibitionArticle()
  // await getLatest()
  // await getMostByColumn()
  await getGroupByColumn()
}

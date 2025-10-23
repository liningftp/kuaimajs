/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import * as log4js from "log4js"
import ServiceExeption from '../../common/exception/ServiceException'
import entity from '../entity'
import mapper from '../mapper'
import StringUtils from '../../utils/StringUtils'

const logger = log4js.getLogger()

export default class Service {

  response = null
  database = ''

  constructor(response, database) {
    this.response = response
    this.database = database
  }

  async create(tableName, restricts, bodyParams, createBy) {
    // console.log('@ tableName -> ', tableName)
    // console.log('@ bodyParams -> ', bodyParams)
    // console.log('@ createBy -> ', createBy)
    const primaryKey = entity.getPrimaryKey(tableName)
    // 检查bodyParams中的字段是否合法（表中有即为合法，不存在为非法）
    if (!entity.checkExists(tableName, bodyParams)) {
      throw new ServiceExeption('包含非法字段', { response: this.response })
    }
    if (createBy) {
      bodyParams.createBy = createBy
    }
    const columnValues = entity.getColumnValues(tableName, bodyParams)

    logger.debug('@@ kuaimajs/core/service/index.js :: this.databas -> ', this.database)
    const primaryValue = await mapper.create(tableName, restricts, primaryKey, columnValues, this.response, this.database)
    return [StringUtils.getSmallHump(primaryKey), primaryValue]
  }

  async createBatch(tableName, restricts, bodyParamsList, createBy) {
    // console.log('@ tableName -> ', tableName)
    // console.log('@ bodyParamsList -> ', bodyParamsList)
    // console.log('@ createBy -> ', createBy)
    const primaryKey = entity.getPrimaryKey(tableName)
    const columnValuesList = []
    for (let i = 0; i < bodyParamsList.length; i++) {
      const bodyParams = bodyParamsList[i]
      // 检查bodyParams中的字段是否合法（表中有即为合法，不存在为非法）
      if (!entity.checkExists(tableName, bodyParams)) {
        throw new ServiceExeption('包含非法字段', { response: this.response })
      }
      bodyParams.createBy = createBy
      const columnValues = entity.getColumnValues(tableName, bodyParams)
      columnValuesList.push(columnValues)
    }
    return await mapper.createBatch(tableName, restricts, primaryKey, columnValuesList, this.response, this.database)
  }

  /**
   * 
   * @param {*} tableName 表名
   * @param {*} primaryKey 主键的名称
   * @param {*} primaryValue 主键的值
   * @returns 
   */
  async removeById(tableName, restricts, primaryValue) {
    const primaryKey = entity.getPrimaryKey(tableName)
    return await mapper.removeById(tableName, restricts, primaryKey, primaryValue, this.response, this.database)
  }

  /**
   * 
   * @param {*} tableName 表名
   * @param {*} primaryKey 主键的名称
   * @param {*} primaryValues 主键的值数组
   * @returns 
   */
  async removeByIds(tableName, restricts, primaryValues) {
    const primaryKey = entity.getPrimaryKey(tableName)
    return await mapper.removeByIds(tableName, restricts, primaryKey, primaryValues, this.response, this.database)
  }

  async relatedRemove(tableName, restricts, primaryValue, relatedTable, relatedValues) {
    const relatedKey = entity.getPrimaryKey(relatedTable)
    const primaryKey = entity.getPrimaryKey(tableName)
    return await mapper.relatedRemove(tableName, restricts, primaryKey, primaryValue, relatedTable, relatedKey, relatedValues, this.response, this.database)
  }

  async update(tableName, restricts, bodyParams, updateBy) {
    logger.debug('@@ service.update ======')
    logger.debug('@@ service.update bodyParams -> ', bodyParams)
    logger.debug('@@ service.update updateBy -> ', updateBy)
    const primaryKey = entity.getPrimaryKey(tableName)
    if (updateBy) {
      bodyParams.updateBy = updateBy
    }
    const columnValues = entity.getColumnValues(tableName, bodyParams)
    logger.debug('@@ service.update columnValues -> ', columnValues)
    return await mapper.update(tableName, restricts, primaryKey, columnValues, this.response, this.database)
  }

  async updateBatch(tableName, restricts, bodyParamsList, updateBy) {
    const primaryKey = entity.getPrimaryKey(tableName)
    const columnValuesList = []
    for (let i = 0; i < bodyParamsList.length; i++) {
      const bodyParams = bodyParamsList[i]
      bodyParams.updateBy = updateBy
      const columnValues = entity.getColumnValues(tableName, bodyParams)
      columnValuesList.push(columnValues)
    }
    return await mapper.updateBatch(tableName, restricts, primaryKey, columnValuesList, this.response, this.database)
  }

  async getById(tableName, restricts, id) {
    const primaryKey = entity.getPrimaryKey(tableName)
    return await mapper.getById(tableName, restricts, primaryKey, id, this.response, this.database)
  }

  async getByIds(tableName, restricts, ids) {
    const primaryKey = entity.getPrimaryKey(tableName)
    return await mapper.getByIds(tableName, restricts, primaryKey, ids, this.response, this.database)
  }

  /**
   * 
   * @param {*} tableName 
   * @param {*} queryParams {
   *   companyId: {
   *     mode: 'equal', // 查询模式， 'equal' | 'like'
   *     value: companyId,
   *   },
   *   pageNum: 1, // 目标页面，1表示第一页，..
   *   pageSize: 10, // 每页数量
   * }
   * @returns 
   */
  async list(tableName, restricts, queryParams, operatorId) {
    // console.log('@@ tableName -> ', tableName)
    // console.log('@@ queryParams -> ', queryParams)
    const { pageNum, pageSize, params, ...fieldParams } = queryParams || {}
    console.log('@@ fieldParams -> ', fieldParams)
    const columnValues = entity.getColumnValues(tableName, fieldParams || {})
    console.log('@@ columnValues -> ', columnValues)
    const extraParams = params || {}
    return await mapper.list(tableName, restricts, columnValues, extraParams, (pageNum || 1), (pageSize || 10), operatorId, this.response, this.database)
  }

  /**
   * 查询最新的count条记录
   * @param {*} tableName 
   * @param {*} restricts 
   * @param {*} count 
   * @returns 
   */
  async getLatest(tableName, restricts, count) {
    return await mapper.getLatest(tableName, restricts, count, this.response, this.database)
  }

  /**
   * 注意：只适用于包含view_count字段的数据表
   * 查询最多浏览量的amount条记录
   * @param {*} tableName 
   * @param {*} restricts 
   * @param {*} property 属性名（小驼峰风格）
   * @param {*} amount 
   * @returns 
   */
  async getMostByColumn(tableName, restricts, property, amount) {
    const columnName = entity.getColumnName(tableName, property)
    // console.log('@@ columnName -> ', columnName)
    return await mapper.getMostByColumn(tableName, restricts, columnName, amount, this.response, this.database)
  }

  /**
   * 按照给定字段分组获取TOP-N
   * @param {*} tableName 
   * @param {*} restricts 
   * @param {*} property 
   * @param {*} amount 
   * @returns 
   */
  async getGroupByColumn(tableName, restricts, property, amount) {
    const result = {}
    const rows = await mapper.getGroupByColumn(tableName, restricts, property, amount, this.response, this.database)
    for (const row of rows) {
      result[row.catalogId] = result[row.catalogId] || []
      result[row.catalogId].push(row)
    }
    return result
  }

}

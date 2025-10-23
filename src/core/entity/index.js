/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2025-01-01 10:42:10 
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:42:10 
 */

import moment from 'moment-timezone'
import StringUtils from '../../utils/StringUtils'
import analysis from './analysis'

// 重要约定：
// field - 指字段在程序中的名称，一般是小驼峰形式：aaBbCc
// column - 指字段在数据库表中的名称，一般是蛇形形式：aa_bb_cc

// 存储实体集合
const entites = {
  // [tableName]: { primaryKey, columns }
}

let currentTimezone = ''

function init(sqlTablePath, timezone) {
  currentTimezone = timezone
  analysis.init(sqlTablePath, (tableName, primaryKey, fields) => {
    add(tableName, primaryKey, fields)
  })
}

function getTableNames() {
  return Object.keys(entites)
}

/**
 * 设置实体对象
 * @param {*} tableName 
 * @param {*} primaryKey 
 * @param {*} columns [
 *  {
 *    column,
 *    type,
 *    auto,
 *    notNull,
 *    comment,
 *  }
 * ]
 */
function add(tableName, primaryKey, columns) {
  entites[tableName] = {
    primaryKey,
    columns,
  }
}

function get() {
  return entites
}

function getPrimaryKey(tableName) {
  const entity = entites[tableName]
  return entity ? entity.primaryKey : ''
}

/**
 * 根据程序字段名称，获取数据表字段名
 * @param {*} tableName 
 * @param {*} field 程序字段名称
 */
function getColumnName(tableName, field) {
  const { columns } = entites[tableName] || {}
  // console.log('@@ fields -> ', fields)
  // console.log('@@ field -> ', field)
  if (!columns) {
    return ''
  }

  let columnName = ''
  for (const { column, type, comment } of columns) {
    if (field == StringUtils.getSmallHump(column)) {
      columnName = column
      break
    }
  }
  return columnName
}

function existsPrimaryParam(tableName, params) {
  const primaryColumn = getPrimaryKey(tableName)
  const primaryField = StringUtils.getSmallHump(primaryColumn)
  return params[primaryField]
}

/**
 * 从传入的参数对象中，移出主键参数
 */
function removePrimaryParam(tableName, params) {
  const primaryColumn = getPrimaryKey(tableName)
  const primaryField = StringUtils.getSmallHump(primaryColumn)
  // console.log('@@ primaryField -> ', primaryField)
  const data = {}
  for (const key in params) {
    if (key != primaryField) {
      data[key] = params[key]
    }
  }
  return data
}

/**
 * 检查bodyParams中的属性在数据表中是否存在（表中有即为合法，不存在为非法）
 * @param { JSON } fields
 */
function checkExists(tableName, fields) {
  const errorFields = []

  // 提取出传入的字段名称
  const keys = Object.keys(fields)

  // console.log('@@ tableName -> ', tableName)
  // console.log('@@ keys -> ', keys)
  // console.log('@@ params -> ', params)

  // 获取数据表所有的列名
  const entity = entites[tableName]
  // 通过字段名快速获取字段属性的对象
  const columnMap = {}
  for (const item of entity.columns) {
    const field = StringUtils.getSmallHump(item.column)
    columnMap[field] = item
  }

  // 遍历传入的字段名
  for (const key of keys) {
    console.log('@@ key -> ', key)
    const item = columnMap[key]
    console.log('@@ item -> ', item)
    // 如果数据表列中没有参数的字段名，则报错为非法字段参数
    if (!item) {
      errorFields.push(key)
    }
  }

  if (errorFields.length) {
    console.log('@@ checkExists ERROR: ', errorFields.join('\n'))
    return [false, errorFields]
  }

  return [true]
}


// 检测params中的参数是否满足必要字段非空
// params中没有的参数，数据库也要求非空，本方法忽略不检测
// params有的参数，数据库要求非空，但是params中该参数的值为空，则返回失败
function checkNotNull(table, params) {
  console.log('@@ checkNotNull :: params -> ', params)
  for (const [field, value] of Object.entries(params)) {
    if (isNotNull(table, field) && StringUtils.isEmpty(value)) {
      return [false, field]
    }
  }
  return [true]
}


/**
 * 判断field是否为非空字段
 * @param {*} table 
 * @param {*} field - 小驼峰命名的字段名 
 */
function isNotNull(table, field) {
  const { columns } = entites[table] || {}
  const column = StringUtils.getSnakeCase(field)
  const { notNull } = columns.find(item => column == item.column) || {}
  return notNull
}

/**
 * 获取column->value的映射对象
 * @param {*} tableName 
 * @param {*} fields 
 * @returns 
 */
function getColumnValues(tableName, fields) {
  // console.log('>>> tableName -> ', tableName)
  // console.log('>>> fields -> ', fields)
  const { columns } = entites[tableName] || {}
  // console.log('>>> columns -> ', columns)
  if (!columns) {
    return {}
  }
  const columnValues = {}
  for (const { column, type, comment } of columns) {
    const property = StringUtils.getSmallHump(column)
    const value = fields[property]
    // console.log('>>> getColumnValues property -> ', property)
    // console.log('>>> getColumnValues value -> ', value)
    if (value || value === '') {
      columnValues[column] = {
        value: fields[property],
        type,
        comment,
      }
    }
  }
  return columnValues
}

/**
 * 将数据库的记录行转成JSON对象
 * @param {*} row 数据库返回的记录行
 * @returns 
 */
function createInstance(row) {
  const propertyValues = {}
  for (const [column, value] of Object.entries(row)) {
    const property = StringUtils.getSmallHump(column)
    propertyValues[property] = (column === 'create_time' || column === 'update_time')
      ? moment.tz(value, currentTimezone).format('YYYY-MM-DD HH:mm:ss')
      : value
  }
  return propertyValues
}

export default {
  init,
  getTableNames,
  add,
  get,
  getPrimaryKey,
  existsPrimaryParam,
  removePrimaryParam,
  checkExists,
  checkNotNull,
  isNotNull,
  getColumnName,
  getColumnValues,
  createInstance,
}

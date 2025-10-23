/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2025-01-01 11:08:54 
 * @Last Modified by:   liningftp@qq.com 
 * @Last Modified time: 2025-07-01 11:08:54 
 */

/**
 * 处理磁盘上的sql表文件
 */


import fs from 'fs'
import path from 'path'
import FileUtils from '../../utils/file/FileUtils'
// import entity from './index'

// 初始化实体，从文件系统中读取sql文件，然后转换成实体对象
function init(sqlTableDir, callback) {
  const files = fs.readdirSync(sqlTableDir)
  // let tableNameList = []
  for (const file of files) {
    if (FileUtils.getExtension(file) === 'sql') {
      const filePath = path.join(sqlTableDir, file)
      const sqlContent = (fs.readFileSync(filePath).toString() || '').trim()
      if (sqlContent) {
        const list = analysisSQL(sqlContent)
        handle(list, callback)
        // const tableNames = handle(sqlContent.toString())
        // tableNameList = [...tableNameList, ...tableNames]
      }
    }
  }

  // console.log('@@ entites -> ', JSON.stringify(entity.get()))
  // return tableNameList
}

/**
 * 处理从sql文件读取的原始文本字符串，最后提取出表名、字段信息和约束信息（包含主键）
 * @param {*} sqlContent 
 * @returns [
 *   [tableName, fieldLines, constraints],
 *   ...
 * ]
 */
function analysisSQL(sqlContent) {
  const sqlList = sqlContent.match(/(?<=-- CREATE_TABLE_START)(.*?)(?=-- CREATE_TABLE_END)/gs)
  const list = []
  for (const sql of sqlList) {
    const tableName = sql.trim().match(/(?<=create table)(.*?)(?=\s*\()/gs)[0].trim()
    const fieldSql = sql.trim().match(/(?<=-- FIELD_START)(.*?)(?=-- FIELD_END)/gs)[0].trim()
    const constraintSql = sql.trim().match(/(?<=-- CONSTRAINT_START)(.*?)(?=-- CONSTRAINT_END)/gs)[0].trim()
    // 定义字段的语句
    const fieldLines = fieldSql.trim().split('\n').map(row => row.trim())
    // 定义约束的语句
    const constraints = constraintSql ? constraintSql.trim().split('\n').map(row => row.trim()) : []
    list.push([tableName, fieldLines, constraints])
  }
  return list
}

// 处理入口
function handle(list, callback) {
  for (const [tableName, fieldLines, constraints] of list) {
    const fields = handleFieldLine(fieldLines)
    const [primaryKey, references] = handleContraints(constraints)
    callback(tableName, primaryKey, fields)
  }
  // const tableNames = list.map(item => item[0])
  // return tableNames
}

/**
 * 处理字段定义信息
 * 把`  um_id                   character varying(10)             not null,             -- '单位编码',`
 * 提取出字段名称、类型、注释
 * @return [
 * {
 *   column,
 *   type,
 *   auto, // 是否为自增型主键
 *   comment,
 *   notNull
 * }, ..
 *]
 */
function handleFieldLine(lines) {
  const list = []
  for (const line of lines) {
    if (!line.trim()) {
      continue
    }
    const [column, type] = line.trim().split(' ').filter(item => item.trim()).map(item => item.trim())
    const auto = /serial$/i.test(type)
    const comment = line.split('--')[1].trim().replace(/'/g, '')
    const notNull = /not null *\,$/i.test(line.split('--')[0].trim())
    list.push({
      column,
      type,
      auto,
      comment,
      notNull,
    })
  }
  return list
}

/**
 * 分析约束规则，提取出主键
 * @param {*} constraints 
 * @return 
 */
function handleContraints(constraints) {
  //   constraint pkey_emp_id primary key (emp_id),
  // 提取主键primaryKey
  let primaryKey = ''
  const references = {}
  for (const constraint of constraints) {
    if (constraint.includes('primary key')) {
      primaryKey = constraint.match(/(?<=\()(.*?)(?=\))/gs)[0].trim()
    }
  }
  return [primaryKey, references]
}

export default {
  init,
}

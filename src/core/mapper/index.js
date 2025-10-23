/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2025-01-01 10:42:16 
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:42:16 
 */

import moment from 'moment-timezone'
import * as log4js from "log4js"
import PgSQL from '../../utils/pgsql'
import ServiceExeption from '../../common/exception/ServiceException'
import entity from '../entity'

const logger = log4js.getLogger()

let pgsql = null

function init(DATABASE_LIST) {
  pgsql = new PgSQL(DATABASE_LIST)
}

function getPgSQL() {
  return pgsql
}


async function _queryTotal(tableName, wheres, params, database) {
  let total = 0
  const sql = `
    select count(*) from ${tableName}
    ${wheres.length ? 'where ' + wheres.join(' and ') : ''}
  `
  console.log('@@ sql -> ', sql)
  console.log('@@ params -> ', params)
  const totalResult = await getPgSQL().queryParams(sql, params, database)
  // console.log('@@ totalResult -> ', totalResult)
  if (totalResult && 0 < totalResult.rowCount) {
    const { count } = totalResult.rows[0]
    total = count - 0
  }
  return total
}


/**
 * 插入操作
 * 要求：目标表必须要有主键，如果主键内容全为数字，则自动转成数值型，否则按字符串型
 * @param {*} tableName 
 * @param {*} primaryKey 
 * @param {*} columnValues 
 * @returns 返回新增行的主键值
 */
async function create(tableName, restricts, primaryKey, columnValues, response, database) {
  const prefix = '@@ src/core/mapper/index.js'
  logger.debug(`${prefix}`)
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const columns = []
  const values = []
  const params = []

  for (const [column, { value }] of Object.entries(columnValues)) {
    if (column == 'create_time' || column == 'update_time') {
      continue
    }
    columns.push(column)
    values.push(`$${params.length + 1}`)
    params.push(value)
  }

  const sql = `
    insert into ${tableName} 
    (${columns.join(', ')}, create_time)
    values
    (${values.join(', ')}, CURRENT_TIMESTAMP)
    returning ${primaryKey}
  `
  console.log('@@ mapper create')
  console.log('@@ sql -> ', sql)
  console.log('@@ params -> ', params)
  console.log('@@ database -> ', database)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    console.log('@@ src/core/mapper/index.js result -> ', result)
    if (result.rowCount) {
      const row = result.rows[0]
      const primaryValue = row[primaryKey]
      return /^\d+$/.test(primaryValue) ? parseInt(primaryValue) : primaryValue
    }
    return 0
  }
  catch (e) {
    let errmsg = e.detail || e.message
    if (errmsg.includes('已经存在')) {
      errmsg = '记录已经存在'
    }
    logger.debug(`@@ src/core/mapper/index.js errmsg -> ${errmsg}`)
    if (response) {
      throw new ServiceExeption(errmsg || '创建时出错', { response })
    }
  }
}

/**
 * 插入操作
 * 要求：目标表必须要有主键，如果主键内容全为数字，则自动转成数值型，否则按字符串型
 * @param {*} tableName 
 * @param {*} primaryKey 
 * @param {*} columnValuesList 
 * @returns 返回新增行的主键值
 */
async function createBatch(tableName, restricts, primaryKey, columnValuesList, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const columns = []
  const values = []
  const params = []

  // console.log('@@ columnValuesList -> ', columnValuesList)

  /* 参考
    INSERT INTO employees (name, age, department)
    VALUES
    ('David', 35, 'Marketing'),
    ('Eve', 27, 'IT'),
    ('Frank', 29, 'HR')
    RETURNING id;
  */
  for (let i = 0; i < columnValuesList.length; i++) {
    const columnValues = columnValuesList[i]
    const columnItems = []
    const valueItems = []
    for (const [column, { value }] of Object.entries(columnValues)) {
      if (column == 'create_time' || column == 'update_time') {
        continue
      }
      if (!columns.length) {
        columnItems.push(column)
      }
      valueItems.push(`$${params.length + 1}`)
      params.push(value)
    }
    if (!columns.length) {
      columns.push(...columnItems, 'create_time')
    }
    values.push(`(${valueItems.join(', ')}, CURRENT_TIMESTAMP)`)
  }

  const sql = `
    insert into ${tableName} 
    (${columns.join(', ')})
    values
    ${values.join(', ')}
    returning ${primaryKey}
  `
  // console.log('@@ sql -> ', sql)
  // console.log('@@ params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    // console.log('@@ result -> ', result)
    const list = []
    if (result.rowCount) {
      for (let i = 0; i < result.rows.length; i++) {
        const row = result.rows[i]
        const primaryValue = row[primaryKey]
        const value = /^\d+$/.test(primaryValue) ? parseInt(primaryValue) : primaryValue
        list.push(value)
      }
    }
    return list
  }
  catch (e) {
    console.log('@@ e -> ', e)
    let msg = e.detail || ''
    if (msg.toLowerCase().includes('already exists')) {
      msg = '信息已经存在'
    }
    throw new ServiceExeption(msg || '创建时出错', { response })
  }
}

/**
 * 删除操作
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {*} primaryKey 主键名称
 * @param {*} primaryValue 主键的值
 * @returns 
 */
async function removeById(tableName, restricts, primaryKey, primaryValue, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = []
  const params = []

  wheres.push(`${primaryKey}=$${params.length + 1}`)
  params.push(primaryValue)

  const sql = `
    update ${tableName} set del_flag='y' 
    where ${restricts.join(' and ')} and (${wheres.join(' or ')})
  `
  const result = await getPgSQL().queryParams(sql, params, database)
  return result.rowCount
}

/**
 * 批量删除操作
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {*} primaryKey 主键名称
 * @param {*} primaryValues 主键的值数组
 * @returns 
 */
async function removeByIds(tableName, restricts, primaryKey, primaryValues, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = []
  const params = []
  for (const value of primaryValues) {
    wheres.push(`${primaryKey}=$${params.length + 1}`)
    params.push(value)
  }

  const sql = `
    update ${tableName} set del_flag='y' 
    where ${restricts.join(' and ')} and (${wheres.join(' or ')})
  `
  const result = await getPgSQL().queryParams(sql, params, database)
  return result.rowCount
}

async function relatedRemove(tableName, restricts, primaryKey, primaryValue, relatedTable, relatedKey, relatedValues, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  // 执行事务
  try {
    const pg = getPgSQL()
    await pg.queryParams('begin;', [])

    // 删除关联表中数据
    let params = []
    let wheres = []
    for (const value of relatedValues) {
      wheres.push(`${relatedKey}=$${params.length + 1}`)
      params.push(value)
    }
    let sql = `update ${relatedTable} set del_flag='y' where ${restricts.join(' and ')} and ( ${wheres.join(' or ')} );`
    // console.log('@@ sql -> ', sql)
    // console.log('@@ params -> ', params)
    await pg.queryParams(sql, params, database)

    // 删除主表数据
    params = []
    sql = `update ${tableName} set del_flag='y' where ${restricts.join(' and ')} and ${primaryKey}=$${params.length + 1};`
    params = [primaryValue - 0]
    // console.log('@@ sql -> ', sql)
    // console.log('@@ params -> ', params)
    await pg.queryParams(sql, params, database)

    await pg.queryParams('commit;', [])

    return 1
  }
  // 异常时执行回滚
  catch (e) {
    logger.debug('@@ rollback -> ', e)
    await getPgSQL().queryParams('rollback;', [])
    return 0
  }
}

/**
 * 更新操作
 * @param {*} tableName 
 * @param {*} primaryKey 主键的名称
 * @param {*} columnValues 待更新数据对象
 * @returns 
 */
async function update(tableName, restricts, primaryKey, columnValues, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const sets = []
  const wheres = []
  const params = []
  let primaryValue = ''

  for (const [column, { value, type }] of Object.entries(columnValues)) {
    if (column == 'create_time' || column == 'update_time') {
      continue
    }
    else if (column == primaryKey) {
      primaryValue = value
    }
    else {
      sets.push(`${column}=$${params.length + 1}`)
      params.push(value)
    }
  }
  wheres.push(`${primaryKey}=$${params.length + 1}`)
  params.push(primaryValue)

  // 简单验证
  if (!wheres.length) {
    return false
  }
  const sql = `
    update ${tableName} set
    ${sets.join(', ')}, update_time=CURRENT_TIMESTAMP
    where ${restricts.join(' and ')} and ${wheres.join(' and ')}
  `
  logger.debug('@@ update sql -> ', sql)
  logger.debug('@@ update params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    logger.debug('@@ update result -> ', result)
    return result.rowCount
  }
  catch (e) {
    logger.debug('@@ e -> ', e)
    throw new ServiceExeption('更新时出错', { response })
  }
}

/**
 * 更新操作
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {*} primaryKey 主键的名称
 * @param {*} columnValuesList 待更新数据对象数组
 * @returns 
 */
async function updateBatch(tableName, restricts, primaryKey, columnValuesList, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const sets = []
  const values = []
  const params = []
  const ass = []

  // console.log('@@ columnValuesList -> ', columnValuesList)

  /* 参考
  update product_footcup as p
  set content = v.content, update_by = v.update_by, update_time = v.update_time
  from (
    values
    (10012, '2s', 1, CURRENT_TIMESTAMP),
    (10013, '3s', 1, CURRENT_TIMESTAMP),
    (10014, '4s', 1, CURRENT_TIMESTAMP)
  )
  as v(id, content, update_by, update_time)
  where p.product_footcup_id = v.id
  */
  for (let i = 0; i < columnValuesList.length; i++) {
    const columnValues = columnValuesList[i]
    const setItems = []
    const asItems = []
    const valueItems = []
    // 找出主键
    for (const column in columnValues) {
      const { value, type } = columnValues[column]
      if (column == primaryKey) {
        valueItems.push(`$${params.length + 1}::bigint`)
        params.push(value)
      }
    }
    for (const [column, { value, type }] of Object.entries(columnValues)) {
      // 忽略主键、创建时间和更新时间的字段，这个有系统来指定，不需要外传进来
      if (column == primaryKey || column == 'create_time' || column == 'update_time') {
        continue
      }
      else {
        if (!sets.length) {
          setItems.push(`${column} = v.${column}`)
        }
        if (!ass.length) {
          asItems.push(`${column}`)
        }
        valueItems.push(`$${params.length + 1}${type == 'bigint' ? '::bigint' : ''}`)
        params.push(value)
      }
    }
    if (!sets.length) {
      sets.push(...setItems, `update_time = CURRENT_TIMESTAMP`)
    }
    if (!ass.length) {
      ass.push('id', ...asItems)
    }
    values.push(`( ${valueItems.join(', ')} )`)
    valueItems.lenght = 0
  }
  const sql = `
    update ${tableName} as p 
    set
    ${sets.join(', ')}
    from (
      values ${values.join(', ')}
    )
    as v(${ass.join(', ')})
    where ${restricts.join(' and ')} && p.${primaryKey} = v.id;
  `
  // console.log('@@ sql -> ', sql)
  // console.log('@@ params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    return result.rowCount
  }
  catch (e) {
    console.log('@@ e -> ', e)
    throw new ServiceExeption('更新时出错', { response })
  }
}

/**
 * 查询操作
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {*} keyValue 主键的值
 * @returns 
 */
async function getById(tableName, restricts, primaryKey, primaryValue, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = []
  const params = []
  wheres.push(`${primaryKey}=$${params.length + 1}`)
  params.push(primaryValue)

  const sql = `
    select * from ${tableName}
    where del_flag='n' and ${wheres.join(' and ')}
  `
  logger.debug('@@ getById sql -> ', sql)
  logger.debug('@@ getById params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    let item = null
    if (result.rowCount) {
      const row = result.rows[0]
      item = entity.createInstance(row)
    }
    return item
  }
  catch (e) {
    logger.debug('@@ e -> ', e)
    throw new ServiceExeption('查询时出错', { response })
  }
}

/**
 * 查询操作
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {*} keyValue 主键的值
 * @returns 
 */
async function getByIds(tableName, restricts, primaryKey, primaryValues, response, database) {
  // console.log('@@ getByIds -> primaryValues', primaryValues)
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = []
  const params = []

  for (const value of primaryValues) {
    wheres.push(`${primaryKey}=$${params.length + 1}`)
    params.push(value)
  }

  const sql = `
    select * from ${tableName}
    where del_flag='n' and ( ${wheres.join(' or ')} )
  `
  // console.log('@@ sql -> ', sql)
  // console.log('@@ params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    let list = []
    if (result.rowCount) {
      for (const row of result.rows) {
        const item = entity.createInstance(row)
        list.push(item)
      }
    }
    return list
  }
  catch (e) {
    console.log('@@ e -> ', e)
    throw new ServiceExeption('查询时出错', { response })
  }

}

/**
 * 分页查询
 * @param {*} tableName 
 * @param {*} restricts 内容不能为空，如果没有限制条件，必须为['1=1']
 * @param {JSON} queryParams 查询的参数对象
 * @returns 
 */
async function list(tableName, restricts, columnValues, extraParams, pageNum, pageSize, operatorId, response, database) {
  const prefix = '@@ /core/mapper/index.js :: list'
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  let wheres = [`del_flag='n'`]
  let params = []

  logger.debug(`${prefix} tableName -> ${tableName}`)
  logger.debug(`${prefix} columnValues -> ${JSON.stringify(columnValues)}`)

  // 构建查询条件语句
  for (const [column, { value, type }] of Object.entries(columnValues)) {
    if (type == 'integer' || type == 'bigint') {
      wheres.push(`${column}=$${params.length + 1}`)
      params.push(value)
    }
    else if (type == 'jsonb') {
      wheres.push(`${column} ? $${params.length + 1}`)
      params.push(value)
    }
    else if (type == 'char(2)' || type == 'char(1)') {
      wheres.push(`${column}=$${params.length + 1}`)
      params.push(value)
    }
    else if (type == 'character') {
      wheres.push(`${column} like concat('%', $${params.length + 1}::text, '%')`)
      params.push(value)
    }
  }

  // 处理查询时间范围
  if (extraParams) {
    const { beginTime, endTime } = extraParams
    if (beginTime) {
      const ctime = moment.tz(beginTime + 'T00:00:00', 'Asia/Shanghai').format()
      wheres.push(`create_time >= $${params.length + 1}`)
      params.push(ctime)
    }
    if (endTime) {
      const ctime = moment.tz(endTime + 'T23:59:59', 'Asia/Shanghai').format()
      wheres.push(`create_time <= $${params.length + 1}`)
      params.push(ctime)
    }
  }

  console.log('@@ wheres -> ', wheres)
  console.log('@@ params -> ', params)
  // 查询总数
  const total = await _queryTotal(tableName, wheres, params, database)
  // console.log('@@ total -> ', total)

  // 查询数据
  // pageNum = pageNum || 1
  // pageSize = pageSize || 10
  const dataScope = `
    offset ($${params.length + 1} - 1) * $${params.length + 2}
    fetch next $${params.length + 3} rows only
  `
  params.push(...[pageNum, pageSize, pageSize])
  const sql = `
    select * from ${tableName}
    where ${restricts.join(' and ')} and ${wheres.join(' and ')}
    order by create_time desc
    ${dataScope}
  `
  logger.debug('@@ core/mapper/index.js :: list sql -> ', sql)
  logger.debug('@@ core/mapper/index.js :: list params -> ', params)
  // 内容数据
  const result = await getPgSQL().queryParams(sql, params, database)
  // console.log('@@ result -> ', result.rows)
  const list = []
  if (result && result.rowCount) {
    for (const row of result.rows) {
      const instance = entity.createInstance(row)
      list.push(instance)
    }
  }
  return [list, total]
}

/**
 * 查询最新的count条记录
 * @param {*} tableName 
 * @param {*} restricts 
 * @param {*} amount 
 * @returns 
 */
async function getLatest(tableName, restricts, amount, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = [...restricts, `del_flag='n'`, `publish='y'`]
  const params = []
  const sql = `
    select * from ${tableName}
    where ${wheres.join(' and ')}
    order by create_time desc
    limit $${params.length + 1} 
  `
  params.push(amount)

  // console.log('@@ sql -> ', sql)
  // console.log('@@ params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    let list = []
    if (result.rowCount) {
      for (const row of result.rows) {
        const item = entity.createInstance(row)
        list.push(item)
      }
    }
    return list
  }
  catch (e) {
    console.log('@@ e -> ', e)
    throw new ServiceExeption('查询时出错', { response })
  }
}

/**
 * 注意：只适用于包含view_count字段的数据表
 * 查询最多浏览量的count条记录
 * @param {*} tableName 
 * @param {*} restricts 
 * @param {*} columnName 字段名称（下划线风格），比如：view_count
 * @param {*} amount 
 * @returns 
 */
async function getMostByColumn(tableName, restricts, columnName, amount, response, database) {
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  const wheres = [...restricts, `del_flag='n'`, `publish='y'`]
  const params = []
  const sql = `
    select * from ${tableName}
    where ${wheres.join(' and ')}
    order by ${columnName} desc
    limit $${params.length + 1} 
  `
  params.push(amount)

  // console.log('@@ sql -> ', sql)
  // console.log('@@ params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    let list = []
    if (result.rowCount) {
      for (const row of result.rows) {
        const item = entity.createInstance(row)
        list.push(item)
      }
    }
    return list
  }
  catch (e) {
    console.log('@@ e -> ', e)
    throw new ServiceExeption('查询时出错', { response })
  }
}

/**
 * 分组获取TOP-N
 * @param {*} tableName 
 * @param {*} restricts 
 * @param {*} columnName 
 * @param {*} amount 
 * @param {*} response 
 * @returns 
 */
async function getGroupByColumn(tableName, restricts, columnName, amount, response, database) {
  const prefix = '@@ /core/mapper/index.js :: getTopNByField'
  if (!restricts || !restricts.length) {
    restricts = ['1=1']
  }
  let wheres = [...restricts, `del_flag='n'`, `publish='y'`]
  let params = []

  logger.debug(`${prefix} tableName -> ${tableName}`)

  const vituralTable = 'ranked_' + tableName
  const sql = `
    WITH ${vituralTable} AS (
      SELECT *,
        ROW_NUMBER() OVER (
          PARTITION BY $${params.length + 1}
          ORDER BY create_time DESC
        ) AS row_num
      FROM ${tableName}
      WHERE ${wheres.join(' and ')}
    )
    SELECT *
    FROM ${vituralTable}
    WHERE row_num <= ${amount};
  `
  params.push(...[columnName])

  // logger.debug('@@ core/mapper/list sql -> ', sql)
  // logger.debug('@@ core/mapper/list params -> ', params)
  try {
    const result = await getPgSQL().queryParams(sql, params, database)
    let list = []
    if (result.rowCount) {
      for (const row of result.rows) {
        const item = entity.createInstance(row)
        list.push(item)
      }
    }
    return list
  }
  catch (e) {
    console.log('@@ e -> ', e)
    throw new ServiceExeption('查询时出错', { response })
  }
}


export default {
  init,
  create,
  createBatch,
  removeById,
  removeByIds,
  relatedRemove,
  update,
  updateBatch,
  getById,
  getByIds,
  list,
  getLatest,
  getMostByColumn,
  getGroupByColumn,
}

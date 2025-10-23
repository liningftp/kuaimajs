/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import StringUtils from '../../utils/StringUtils'
import AjaxResult from '../../common/AjaxResult'
import ListResult from '../../common/ListResult'
import JsonWebToken from '../../security/JsonWebToken'
import Service from '../service'
import entity from '../entity'
import * as log4js from "log4js"

const logger = log4js.getLogger()

function getRestricts(constraints, req) {
  const { userId } = JsonWebToken.getData(req)
  const restricts = []
  constraints = constraints || []
  for (const constraint of constraints) {
    const [key, value] = constraint.trim().split('=')
    if (value == 'user_id') {
      restricts.push(`${key}=${userId}`)
    }
    else {
      restricts.push(`${key}=${value}`)
    }
  }
  return restricts
}

// 通过photoId获取photoDataJson数据
async function getPhotoDataByIds(service, photoTableName, restricts, photoIds) {
  // console.log('/// getPhotoDataByIds photoIds -> ', photoIds)
  const rows = await service.getByIds(photoTableName, restricts, photoIds)
  // console.log('/// getPhotoDataByIds rows -> ', rows)
  const photoPrimaryKeyName = StringUtils.getSmallHump(entity.getPrimaryKey(photoTableName))
  // console.log('/// getPhotoDataByIds photoPrimaryKeyName -> ', photoPrimaryKeyName)
  const jsonData = {}
  for (const row of rows) {
    const data = {
      [photoPrimaryKeyName]: row[photoPrimaryKeyName],
      title: row.title || '',
      description: row.description || '',
      minDir: row.minDir,
      midDir: row.midDir,
      maxDir: row.maxDir,
      fullDir: row.fullDir,
    }
    jsonData[row[photoPrimaryKeyName]] = data
  }
  return jsonData
}


export default class controller {
  /**
   * 新增
   */
  static async create(database, tableName, { delayMethod, constraints, createPrimaryValue }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const prefix = '@@ /core/controller/index.js'
    // console.log(`${prefix} database -> `, database)
    // console.log(`${prefix} tableName -> `, tableName)
    // console.log(`${prefix} bodyParams -> `, bodyParams)

    const { userId, openid } = JsonWebToken.getData(req)

    // 0 将bodyParams中的主键参数过滤掉，防止参数干扰，因为创建数据时，不需要调用方提供主键参数
    bodyParams = entity.removePrimaryParam(tableName, bodyParams)
    // console.log('@@ bodyParams removePrimaryKey -> ', bodyParams)

    // 后台规范: 如果bodyParmas中有携带userId参数，则userId的值必须和token中的userId值一致
    if (bodyParams.userId && bodyParams.userId != userId) {
      return AjaxResult.error(`保留字段userId必须时操作者本人`)
    }

    // 1 检查bodyParams中是否有非法字段
    const [checkOk, errorFields] = entity.checkExists(tableName, bodyParams)
    if (!checkOk) {
      // throw new ServiceExeption('包含非法字段', { response: this.response })
      return AjaxResult.error(`非要求字段: ${errorFields.join(', ')}`)
    }

    // 2 检测要求非空的字段
    const [passed, field] = entity.checkNotNull(tableName, bodyParams)
    if (!passed) {
      return AjaxResult.error(`字段${field}不能为空`)
    }

    // 生成主键名称
    const primaryKeyName = StringUtils.getSmallHump(entity.getPrimaryKey(tableName))

    // 3 如果存在createPrimaryValue函数，就给主键赋值
    // 这里不检测该主键是否为自增型，由传入方根据表结构自行控制
    if (createPrimaryValue) {
      bodyParams[primaryKeyName] = createPrimaryValue()
    }

    // console.log('@@ bodyParams -> ', bodyParams)

    const restricts = getRestricts(constraints, req)
    const service = new Service(res, database)

    // 4 遍历传入的字段中有没有*PhotoIds或者photoIds，如果有则去配套图片表中获取对应的详情
    for (const [key, item] of Object.entries(bodyParams)) {
      if (/photoIds$/i.test(key)) {
        // console.log('@@ *photoIds key -> ', key)
        const photoIds = item || []
        if (photoIds.length > 0) {
          const jsonKeyName = key.replace(/Ids$/i, 'DataJson')
          // console.log('@@ jsonKeyName -> ', jsonKeyName)
          bodyParams[jsonKeyName] = await getPhotoDataByIds(service, `${tableName}_photo`, restricts, photoIds)
          // console.log('@@ jsonData -> ', bodyParams[jsonKeyName])
        }
      }
    }

    // 4 执行创建操作
    const primaryValue = await service.create(tableName, restricts, bodyParams, userId)
    // 如果还没有主键值，则给主键赋值，这种情况发生在自增型主键时
    if (!bodyParams[primaryKeyName]) {
      const [_, primaryKeyValue] = primaryValue
      bodyParams[primaryKeyName] = primaryKeyValue
    }
    const result = primaryValue ? AjaxResult.success({ primaryValue }) : AjaxResult.error()

    // 5 将结果发送到请求端
    res.setHeader('Content-Type', 'application/json')
    res.end(result.stringify())

    // 6 处理完前端请求后的逻辑
    // TODO 类似UGC内容安全识别
    if (delayMethod) {
      await delayMethod(bodyParams, userId, openid)
    }

    return 'HAVE_SEND'
  }

  /**
   * 批量新增
   */
  static async createBatch(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    // 
    // console.log('@@ bodyParams -> ', bodyParams)
    const { userId } = JsonWebToken.getData(req)
    const restricts = getRestricts(constraints, req)
    const service = new Service(res, database)
    // 返回新行主键值
    const primaryValueList = await service.createBatch(tableName, restricts, bodyParams, userId)
    return primaryValueList ? AjaxResult.success({ primaryValueList }) : AjaxResult.error()
  }

  /**
   * 单个删除
   * @param {*} tableName 
   * @param {*} constraints - ['create_by=user_id']
   * @returns 
   */
  static async removeById(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const { userId } = JsonWebToken.getData(req)

    const restricts = getRestricts(constraints, req)

    const id = pathVars.id || ''
    const service = new Service(res, database)
    const result = await service.removeById(tableName, restricts, id)
    return result ? AjaxResult.success() : AjaxResult.error()
  }

  /**
   * 批量删除
   */
  static async removeByIds(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const { userId } = JsonWebToken.getData(req)
    const restricts = getRestricts(constraints, req)

    const ids = (pathVars.id || '').split(',').map(id => id - 0).filter(id => id)
    const service = new Service(res, database)
    const result = await service.removeByIds(tableName, restricts, ids)
    return result ? AjaxResult.success() : AjaxResult.error()
  }

  /**
   * 关联删除，比如product中包含photoIds，先将photoIds对应photo表中字段photoId数据行删除，然后再删除product
   * 使用事务操作
   */
  static async relatedRemove(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const { userId } = JsonWebToken.getData(req)
    const restricts = getRestricts(constraints, req)

    const relatedTable = pathVars.relatedTable || ''
    const relatedIds = (pathVars.relatedIds || '').split(',').map(id => id - 0).filter(id => id)

    const id = pathVars.id || ''

    // console.log('@@ relatedTable -> ', relatedTable)
    // console.log('@@ relatedIds -> ', relatedIds)
    // console.log('@@ tableName -> ', tableName)
    // console.log('@@ id -> ', id)

    const service = new Service(res, database)
    const result = await service.relatedRemove(tableName, restricts, id, relatedTable, relatedIds)
    return result ? AjaxResult.success() : AjaxResult.error()
  }

  /**
   * 修改
   */
  static async update(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    // console.log('@@ core/controller update')

    const { userId, openid } = JsonWebToken.getData(req)

    // 后台规范: 如果bodyParmas中有携带userId参数，则userId的值必须和token中的userId值一致
    if (bodyParams.userId && bodyParams.userId != userId) {
      return AjaxResult.error(`保留字段userId必须时操作者本人`)
    }

    // 0 检查传入参数重是否包含表主键参数
    if (!entity.existsPrimaryParam(tableName, bodyParams)) {
      const primaryColumn = entity.getPrimaryKey(tableName)
      return AjaxResult.error(`缺少参数：${StringUtils.getSmallHump(primaryColumn)}`)
    }

    // 1 检查bodyParams中的字段是否合法（表中有即为合法，不存在为非法）
    const [checkOk, errorFields] = entity.checkExists(tableName, bodyParams)
    if (!checkOk) {
      // throw new ServiceExeption('包含非法字段', { response: this.response })
      return AjaxResult.error(`包含非法字段: ${errorFields.join(', ')}`)
    }

    // 2 检测要求非空的字段
    const [passed, field] = entity.checkNotNull(tableName, bodyParams)
    if (!passed) {
      return AjaxResult.error(`字段${field}不能为空`)
    }

    logger.debug('@@ core/controller/index/update bodyParams -> ', bodyParams)
    const restricts = getRestricts(constraints, req)

    constraints = constraints || []
    for (const constraint of constraints) {
      const [key, value] = constraint.trim().split('=')
      if (value == 'userId') {
        bodyParams[key] = userId
      }
    }
    logger.debug('@@ core/controller/index/update bodyParams -> ', bodyParams)


    const service = new Service(res, database)

    // 3 遍历传入的字段中有没有*PhotoIds或者photoIds，如果有则去配套图片表中获取对应的详情
    for (const [key, item] of Object.entries(bodyParams)) {
      if (/photoIds$/i.test(key)) {
        const jsonKeyName = key.replace(/Ids$/i, 'DataJson')
        const photoIds = item || []
        if (photoIds.length > 0) {
          console.log('@@ jsonKeyName -> ', jsonKeyName)
          bodyParams[jsonKeyName] = await getPhotoDataByIds(service, `${tableName}_photo`, restricts, photoIds)
          console.log('@@ jsonData -> ', bodyParams[jsonKeyName])
        }
        else {
          bodyParams[key] = []
          bodyParams[jsonKeyName] = {}
        }
      }
    }

    // 4 执行更新操作
    const updateCount = await service.update(tableName, restricts, bodyParams, userId)
    const result = updateCount ? AjaxResult.success() : AjaxResult.error()

    // 5 将结果发送到请求端
    res.setHeader('Content-Type', 'application/json')
    res.end(result.stringify())

    // 6 处理完前端请求后的逻辑
    // TODO 类似UGC内容安全识别
    if (delayMethod) {
      await delayMethod(bodyParams, userId, openid)
    }

    return 'HAVE_SEND'
  }

  /**
   * 批量修改
   */
  static async updateBatch(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const { userId } = JsonWebToken.getData(req)
    const restricts = getRestricts(constraints, req)

    // 需要对tableName进行安全检查，不是所有的表都可以update
    // ...
    const service = new Service(res, database)
    const result = await service.updateBatch(tableName, restricts, bodyParams, userId)
    return result ? AjaxResult.success() : AjaxResult.error()
  }


  /**
   * 按照主键id查询
   */
  static async getById(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const restricts = getRestricts(constraints, req)
    const { id } = pathVars
    const service = new Service(res, database)
    const item = await service.getById(tableName, restricts, id)
    const ajax = AjaxResult.success(item)
    return ajax
  }

  /**
   * 按照主键数组ids查询
   */
  static async getByIds(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    // console.log('@@ pathVars -> ', pathVars)
    const restricts = getRestricts(constraints, req)
    let { ids } = pathVars
    console.log('@@ ids -> ', ids)
    ids = (ids || '').trim().split(',')
    if (!ids.length) {
      return []
    }
    const service = new Service(res, database)
    const list = await service.getByIds(tableName, restricts, ids)
    const listResult = ListResult.success(list)
    return listResult
  }

  /**
   * 根据条件搜索
   */
  static async list(database, tableName, { delayMethod, constraints }, req, res, urlParams, bodyParams, pathVars, bodyRaw) {
    const { userId } = JsonWebToken.getData(req)
    const restricts = getRestricts(constraints, req)
    const service = new Service(res, database)
    // console.log('@@ urlParams -> ', urlParams)
    // console.log('@@ bodyParams -> ', bodyParams)
    logger.debug('@@ core/controller/list restricts -> ', restricts)
    const [list, total] = await service.list(tableName, restricts, urlParams, userId)
    const listResult = ListResult.success(list)
    listResult.put('total', total)
    return listResult
  }

}

// export default {
//   create,
//   createBatch,
//   removeById,
//   removeByIds,
//   relatedRemove,
//   update,
//   updateBatch,
//   getById,
//   getByIds,
//   list,
// }

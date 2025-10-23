/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2025-01-01 10:43:15 
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:43:15 
 */

/**
 * 这是个用于创建路由的工具方法
 */

import controller from '../controller'

/**
 * 
 * @param {*} database 对于tableName相同但分属不同库的情况，flag标记可以用作区分，flag可以是数据库名称，或者其他标记 
 * @param {*} tableName 
 * @param {*} coreMethodList [
 *   'getById',
 *   'getByIds',
 *   'list',
 * ]
 * @param {*} customMethodJson {
 *   'create': fun,
 *   'removeById': fun,
 *   'removeByIds': fun,
 *   'relatedRemove': fun,
 *   'update': fun,
 * }
 */
export function createRoutes(database, tableName, requires, coreMethodList, customMethodJson, delayMethodJSON, createPrimaryValue) {
  requires = requires || []
  coreMethodList = coreMethodList || []
  customMethodJson = customMethodJson || {}
  delayMethodJSON = delayMethodJSON || {}

  // console.log('@@ ', [database, tableName, coreMethodList, customMethodJson, loginMethodName])

  const createPath = `/${tableName}`
  const removeByIdPath = `/${tableName}/id/{id}`
  const removeByIdsPath = `/${tableName}/ids/{ids}`
  const relatedRemovePath = `/${tableName}/related_remove/{id}/{relatedTable}/{relatedIds}`
  const updatePath = `/${tableName}`
  const getByIdPath = `/${tableName}/id/{id}`
  const getByIdsPath = `/${tableName}/ids/{ids}`
  const listPath = `/${tableName}/list`

  const router = {}

  // 处理create方法
  const createMethod = coreMethodList.includes('create') ? controller.create : customMethodJson.create
  if (createMethod) {
    (router[createPath] = (router[createPath] || {}))['post'] = {
      requires,
      handler: (...args) => createMethod(database, tableName, { delayMethod: delayMethodJSON.create, constraints: [], createPrimaryValue }, ...args),
    }
  }

  // 处理remove方法
  const removeByIdMethod = coreMethodList.includes('removeById') ? controller.removeById : customMethodJson.removeById
  if (removeByIdMethod) {
    (router[removeByIdPath] = (router[removeByIdPath] || {}))['delete'] = {
      requires,
      handler: (...args) => removeByIdMethod(database, tableName, { delayMethod: delayMethodJSON.removeById, constraints: ['create_by=user_id'] }, ...args),
    }
  }
  const removeByIdsMethod = coreMethodList.includes('removeByIds') ? controller.removeByIds : customMethodJson.removeByIds
  if (removeByIdsMethod) {
    (router[removeByIdsPath] = (router[removeByIdsPath] || {}))['delete'] = {
      requires,
      handler: (...args) => removeByIdsMethod(database, tableName, { delayMethod: delayMethodJSON.removeByIds, constraints: ['create_by=user_id'] }, ...args),
    }
  }
  const relatedRemoveMethod = coreMethodList.includes('relatedRemove') ? controller.relatedRemove : customMethodJson.relatedRemove
  if (relatedRemoveMethod) {
    (router[relatedRemovePath] = (router[relatedRemovePath] || {}))['delete'] = {
      requires,
      handler: (...args) => relatedRemoveMethod(database, tableName, { delayMethod: delayMethodJSON.relatedRemove, constraints: ['create_by=user_id'] }, ...args),
    }
  }

  // 处理修改方法
  const updateMethod = coreMethodList.includes('update') ? controller.update : customMethodJson.update
  if (updateMethod) {
    (router[updatePath] = (router[updatePath] || {}))['put'] = {
      requires,
      handler: (...args) => updateMethod(database, tableName, { delayMethod: delayMethodJSON.update, constraints: ['create_by=user_id'] }, ...args
      ),
    }
  }

  // 查询方法
  const getByIdMethod = coreMethodList.includes('getById') ? controller.getById : customMethodJson.getById
  if (getByIdMethod) {
    (router[getByIdPath] = (router[getByIdPath] || {}))['get'] = {
      requires,
      handler: (...args) => getByIdMethod(database, tableName, { delayMethod: delayMethodJSON.getById, constraints: [] }, ...args),
    }
  }
  const getByIdsMethod = coreMethodList.includes('getByIds') ? controller.getByIds : customMethodJson.getByIds
  if (getByIdMethod) {
    (router[getByIdsPath] = (router[getByIdsPath] || {}))['get'] = {
      requires,
      handler: (...args) => getByIdsMethod(database, tableName, { delayMethod: delayMethodJSON.getByIds, constraints: [] }, ...args),
    }
  }
  const listMethod = coreMethodList.includes('list') ? controller.list : customMethodJson.list
  if (listMethod) {
    (router[listPath] = (router[listPath] || {}))['get'] = {
      requires,
      handler: (...args) => listMethod(database, tableName, { delayMethod: delayMethodJSON.list, constraints: [] }, ...args),
    }
  }

  return router

}

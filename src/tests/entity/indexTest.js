/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import entity from '../../entity'

const tableName = 'product'
const primaryKey = 'product_id'
const fields = [
  {
    column: 'product_id',
    type: 'bigserial',
  },
  {
    column: 'name',
    type: 'character',
  },
  {
    column: 'photos',
    type: 'json',
  },
  {
    column: 'publish',
    type: 'char',
  },
  {
    column: 'create_time',
    type: 'timestamp',
  }
]
const params = {
  productId: 10001,
  name: 'xxx',
  photos: { "a": "aa", "b": "bb" },
  publish: 'y',
  createTime: '2024-09-13 01:01:01',
}
const row = {
  product_id: 10001,
  name: 'xxx',
  photos: { "a": "aa", "b": "bb" },
  publish: 'y',
  create_time: '2024-09-13 01:01:01',
}

function test() {
  entity.add(tableName, primaryKey, fields)
  console.log('@@ entity.getPrimaryKey -> ', entity.getPrimaryKey(tableName))
  console.log('@@ entity.getColumnValues -> ', entity.getColumnValues(tableName, params))
  console.log('@@ entity.createInstance -> ', entity.createInstance(row))
}

export default {
  test,
}

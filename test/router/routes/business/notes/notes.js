/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import util from '@/kuaimajs/utils/util'

const database = 'kuaimajs'

const params = {
  database,
  table: 'notes',
  requires: ['login'],
  coreMethods: ['create', 'removeById', 'removeByIds', 'relatedRemove', 'update', 'getById', 'getByIds', 'list'],
  customMethods: [],
  delayMethodJson: {},
  getPrimaryValue() {
    return util.createNotesId()
  },
}

export default {
  params,
}

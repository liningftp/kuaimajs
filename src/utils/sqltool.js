/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */


function combineWhere(sql, where) {
  where = (where || '').trim()
  if (!where) {
    return sql
  }

  where = where.replace(/^and/i, '')
  if (sql.includes('where')) {
    return sql + ' and ' + where
  }
  else {
    return sql + ' where ' + where
  }
}

export default {
  combineWhere,
}

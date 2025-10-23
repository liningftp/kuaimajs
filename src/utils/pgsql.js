/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import pg from "pg"

class PgSQL {
  pool = {}

  constructor(DATABASE_LIST) {
    // 外部数据库
    for (const [name, item] of Object.entries(DATABASE_LIST)) {
      const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = item
      this.pool[name] = new pg.Pool({
        host: DB_HOST,
        port: DB_PORT, //端口号
        database: DB_NAME, //数据库名称
        user: DB_USER, //用户名
        password: DB_PASS, //密码
        max: 100, // 连接池最大连接数
        idleTimeoutMillis: 30000, // 连接最大空闲时间 30s
        timeout: 10000, // 5秒超时
      })
    }
  }

  //查询数据
  async query(sqlString, database) {
    const pool = this.pool[database]
    if (!pool) {
      return null
    }
    return new Promise((resolve, reject) => {
      pool.connect((err, client, done) => {
        if (err) {
          reject(err)
        }
        else {
          client.query(sqlString, (err, result) => {
            client.release()
            if (err) {
              reject(err)
            }
            else {
              resolve(result)
            }
          })
        }
      })
    })
  }

  //查询数据
  async queryParams(sqlString, params, database) {
    const pool = this.pool[database]
    if (!pool) {
      return null
    }
    return new Promise((resolve, reject) => {
      try {
        pool.connect((err, client, done) => {
          if (err) {
            reject(err)
          }
          else {
            client.query(sqlString, params, (err, result) => {
              client.release()
              if (err) {
                reject(err)
              }
              else {
                resolve(result)
              }
            })
          }
        })
      }
      catch (e) {
        reject(e)
      }
    })
  }
}

export default PgSQL

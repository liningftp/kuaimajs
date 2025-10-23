/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import moment from 'moment-timezone'
import * as log4js from "log4js"
import GlobalExceptionHandler from './common/exception/GlobalExceptionHandler'
import server from './utils/server'
import entity from './core/entity'
import mapper from './core/mapper'
import { setRootPath } from './stores/global'

/**
 * 初始化入口
 * @param {*} config { HOST_NAME, LISTEN_PORT, CURRENT_TIMEZONE, SQL_TABLE_DIR, DATABASE_LIST }
 * @param {*} router 
 * @param {*} initRoutes 
 */
function init(config, router, initRoutes) {
  const { HOST_NAME, LISTEN_PORT, CURRENT_TIMEZONE, SQL_TABLE_DIR, DATABASE_LIST } = config
  GlobalExceptionHandler.init()
  setRootPath(import.meta.dirname)

  moment.tz.setDefault(CURRENT_TIMEZONE)

  log4js.configure({
    appenders: {
      stdout: {
        type: "stdout"
      },
      files: { type: "file", filename: "cheese.log" }
    },
    categories: {
      default: { appenders: ["stdout", "files"], level: "debug" }
    },
  })

  // 读取分析数据表
  entity.init(SQL_TABLE_DIR, CURRENT_TIMEZONE)
  mapper.init(DATABASE_LIST)

  initRoutes()

  // 初始化监听爬虫请求
  server.init(router, {
    host: HOST_NAME,
    port: LISTEN_PORT,
  })

  // 启动定时任务，周期30秒
  // crontab.addTask('media_loop_sync_trace', async () => {
  //   const list = [
  //     ['exhibition_article', 'exhibArtId']
  //   ]
  //   for (const item of list) {
  //     await loopTrace.run(...item)
  //   }
  // })
  // crontab.start(30)
}

export default { init }

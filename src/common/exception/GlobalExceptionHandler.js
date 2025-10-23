/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import AjaxResult from '../AjaxResult'
import ErrorMessage from '../constant/ErrorMessage'

function init() {
  process.on('uncaughtException', (err) => {
    // 在这里可以做一些处理或记录日志
    const { module, code, args, message } = err

    // console.log('@@ err -> ', err)

    if (module == 'service') {
      const ajax = AjaxResult.error(message)
      const { response } = args
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.end(ajax.stringify())
    }
    else if (ErrorMessage[code]) {
      const ajax = AjaxResult.error(ErrorMessage[code])
      const { response } = args
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.end(ajax.stringify())
    }
    else if (args && args.response) {
      console.log('xxxxxxxxxxxxxx')
      const { response } = args
      const ajax = AjaxResult.error(message)
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.end(ajax.stringify())

    }
    else {
      // const ajax = AjaxResult.error(err.message)
      // res.end(ajax.stringify())
      console.log(err)
    }

  })

}

export default {
  init,
}
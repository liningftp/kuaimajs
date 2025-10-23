/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import * as log4js from 'log4js'

import url from 'url'
import qs from 'qs'
import FormUtils from '@/kuaimajs/utils/html/FormUtils'
import Authorization from '@/kuaimajs/security/Authorization'
import LoginSecurity from '@/kuaimajs/security/LoginSecurity'

const logger = log4js.getLogger()

/**
 * server将接收到的内容传递过来
 * @param {*} req 
 * @param {*} res 
 * @param {*} method 
 * @param {Buffer} rawBody 
 */
async function processor(req, res, method, rawBody, route, pathVars) {
  const prefix = '@@ /router/handler.js :: '
  console.log(`${prefix} req.url -> `, req.url)

  const { requires, handler } = route
  console.log('@@ requires -> ', requires)
  // 执行检验要求
  if (requires && requires.length) {
    checkRequire(req, res, requires)
  }

  let urlParams = null
  let bodyParams = null
  const parsedUrl = url.parse(req.url, true)
  urlParams = qs.parse(parsedUrl.query)

  // 处理业务
  const contentType = req.headers['content-type']
  if (handler) {
    let result = null

    // 资源请求（一般都是get请求）
    if ('/' === req.url || /^\/.*\.(js||css)/.test(req.url) || /^\/assets/.test(req.url) || /^\/resources/.test(req.url)) {
      const [content, mimetype] = await handler(req, res, urlParams, bodyParams, pathVars)
      res.setHeader('Content-Type', mimetype)
      res.end(content)
      return
    }

    // API请求
    if (method == 'get' || method == 'delete') {
      result = await handler(req, res, urlParams, bodyParams, pathVars)
    }
    else if (method == 'post' || 'put') {
      // 文件上传接口
      if (contentType && contentType.startsWith('multipart/form-data')) {
        const form = FormUtils.parseRawBodyToForm(req, rawBody)
        result = await handler(req, res, urlParams, bodyParams, pathVars, form)
      }
      // 普通接口
      else {
        bodyParams = rawBody.length ? JSON.parse(rawBody.toString()) : null
        logger.debug(`${prefix} bodyParams -> `, bodyParams)
        result = await handler(req, res, urlParams, bodyParams, pathVars)
      }
    }

    // 如果result是HAVE_SEND，则不需要进行res.end处理，因为handler中已经处理完毕并res.end过了
    // 这种情况比较少见，一般发生在：请求到达后需要立即返回结果，然后继续处理后面的逻辑
    if (result != 'HAVE_SEND') {
      try {
        res.setHeader('Content-Type', 'application/json')
        res.end(result.stringify())
      }
      catch (e) {
        console.log('@@ processor ERROR: ', e)
      }
    }
  }
  else {
    // 不应该存在这种情况
    console.log('@@ ERROR: No handler')
  }
}

// 根据配置中的要求进行检验
function checkRequire(req, res, requires) {
  for (const require of requires) {
    if (require === 'login') {
      LoginSecurity.checkLogin(req, res)
    }
    else if (/^permission/.test(require)) {
      const perm = require.split('/')[1].trim()
      Authorization.permission(req, res, perm)
    }
  }
}

export default {
  processor
}

/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import { getRoute } from './routes'
import handler from './handler'

export default async function (req, res, method, rawBody) {
  console.log('@@ req.url -> ', req.url)
  method = method.toLowerCase()
  const { route, pathVars } = getRoute(req.url, method)
  console.log('@@ route -> ', route)
  if (!route) {
    let content = '404'
    let mimetype = 'text/html'
    res.setHeader('Content-Type', mimetype)
    res.end(content)
  }
  else {
    return await handler.processor(req, res, method, rawBody, route, pathVars)
  }
}

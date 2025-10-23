/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import http from 'http'

function init(router, config) {
  const { host, port } = config
  const server = http.createServer()

  server.on('request', async (req, res) => {
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('Server', 'nginx')
    res.setTimeout(6500, () => {
      res.statusCode = 408; // 请求超时状态码
      res.end('Request Timeout');
    })
    res.setHeader('Transfer-Encoding', 'chunked')
    res.setHeader('Vary', 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('X-Xss-Protection', '1; mode=block')

    const { method } = req
    // console.log('@@ ------------------------------------------')
    console.log('@@ req.url -> ', req.url)
    console.log('@@ req START  -> ', Date.now())
    // console.log('@@ method -> ', method)

    // 处理GET请求
    if (method.toUpperCase() === 'GET') {
      await router(req, res, method)
    }
    // 处理POST、PUT请求
    else if (method.toUpperCase() === 'POST' || method.toUpperCase() === 'PUT') {
      let chunks = []
      let totalFileSize = 0
      req.on('data', chunk => {
        totalFileSize += chunk.length
        chunks.push(chunk)
      })
      req.on('end', async () => {
        // console.log('@@ server - receive :' + chunks)
        const rawBody = Buffer.concat(chunks, totalFileSize)
        await router(req, res, method, rawBody)
      })
    }
    // 处理DELETE请求
    if (method.toUpperCase() === 'DELETE') {
      await router(req, res, method)
    }
  })

  server.keepAliveTimeout = 65000 // 保持 Keep-Alive 连接的超时时间为65秒
  server.listen(port)
  console.log(`Server working at http://${host}:${port}`)
}

export default { init }

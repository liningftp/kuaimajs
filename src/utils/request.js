/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import http from 'http'
import https from 'https'
import querystring from 'querystring'
import qs from 'qs'

async function gethttps(url, params) {
  if (params) {
    url = url + '?' + querystring.stringify(params)
  }
  const promise = new Promise((resolve, reject) => {
    const req = https.request(url, res => {
      let responseData = ''

      res.setEncoding('utf8')
      // 接收数据片段
      res.on('data', (chunk) => {
        responseData += chunk
      })
      // 响应完全接收完毕
      res.on('end', () => {
        resolve(responseData)
      })

    })

    // 监听请求的error事件来捕捉网络错误
    req.on('error', (e) => {
      console.error(`请求遇到问题: ${e.message}`);
    })

    // 结束请求
    req.end()
  })

  return promise
}

function httpsget(hostname, path, params, header) {
  const ss = qs.stringify(params || {})
  path += ss ? ('?' + ss) : ''

  const options = {
    hostname,
    path,
    method: 'GET', // 明确指定方法为GET
    headers: { // 设置自定义头部
      ...header
    }
  }

  const promise = new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let responseData = ''
      res.setEncoding('utf8')
      // 接收数据片段
      res.on('data', (chunk) => {
        responseData += chunk
      })
      // 响应完全接收完毕
      res.on('end', () => {
        resolve(responseData)
      })

    })

    // 监听请求的error事件来捕捉网络错误
    req.on('error', (e) => {
      console.error(`请求遇到问题: ${e.message}`);
    })

    // 结束请求
    req.end()
  })

  return promise
}

async function httpspost(hostname, path, data, headers) {
  // 将数据作为请求主体发送
  const postData = (typeof data === 'string') ? data : JSON.stringify(data)
  const options = {
    hostname,
    port: 443,
    path, // : '/news/save',
    method: 'POST',
    headers: {
      // 'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData),
      ...(headers || {})
    },
  }

  const promise = new Promise((resolve, reject) => {
    // 创建一个POST请求
    const req = https.request(options, (res) => {
      let responseData = ''
      res.on('data', (chunk) => {
        responseData += chunk;
      })
      res.on('end', () => {
        resolve(responseData)
      })
    })
    req.write(postData)
    req.end()
  })

  return promise
}

async function get(host, port, path, params, headers) {
  const options = {
    method: 'get',
    host,
    port,
    'path': path + querystring.stringify(params || {}),
    headers,
  }

  const promise = new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      let responseData = ''

      res.setEncoding('utf8')
      // 接收数据片段
      res.on('data', (chunk) => {
        responseData += chunk
      })
      // 响应完全接收完毕
      res.on('end', () => {
        resolve(responseData)
      })

    })

    // 监听请求的error事件来捕捉网络错误
    req.on('error', (e) => {
      console.error(`请求遇到问题: ${e.message}`);
    })

    // 结束请求
    req.end()
  })

  return promise
}

async function post(host, port, path, data, headers) {
  const options = {
    method: 'post',
    host,
    port,
    path, // : '/news/save',
    headers,
  }

  const promise = new Promise((resolve, reject) => {
    // 创建一个POST请求
    const req = http.request(options, (res) => {
      let responseData = ''

      res.on('data', (chunk) => {
        responseData += chunk;
      })

      res.on('end', () => {
        resolve(responseData)
      })
    })

    // 将数据作为请求主体发送
    const postData = JSON.stringify(data)

    req.write(postData)
    req.end()
  })

  return promise
}

export default {
  gethttps,
  httpsget,
  httpspost,
  get,
  post,
}

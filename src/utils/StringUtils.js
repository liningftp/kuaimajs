/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import Constants from '../common/constant/Constants'

function isEmpty(value) {
  // 检查 null 和 undefined
  if (value == null) {
    return true
  }

  // 检查字符串（包括空白字符串）
  if (typeof value === 'string') {
    return value.trim() === ''
  }

  // 检查数组
  if (Array.isArray(value)) {
    return value.length === 0
  }

  // 检查 Map 和 Set
  if (value instanceof Map || value instanceof Set) {
    return value.size === 0
  }

  // 检查对象（包括没有可枚举属性的对象）
  if (value instanceof Object) {
    return Object.keys(value).length === 0
  }

  // 其他类型（数字、布尔值、函数等）都不为空
  return false
}

function ishttp(link) {
  return link.startsWith(Constants.HTTP) || link.startsWith(Constants.HTTPS)
}

/**
 * 截取字符串
 * 
 * @param str 字符串
 * @param start 开始
 * @return 结果
 */
function substring(str, start) {
  return str.substring(start)
}

/**
 * 匹配url路由模式
 * @param {*} url 
 * @param {*} pattern 
 * @returns 
 */
function matchUrlPattern(url, pattern) {
  let isMatch = true
  const pathVars = {}

  // 针对首页情况
  if (url === '/') {
    if (pattern === '/') {
      isMatch = true
    }
    else {
      isMatch = false
    }
    return { isMatch, pathVars }
  }

  // 去掉url首尾的'/'符号
  const urlList = url.replace(/^\/|\/$/g, '').split('/')
  // 去掉pattern首尾的'/'符号
  const patList = pattern.replace(/^\/|\/$/g, '').split('/')

  // url和pattern，分隔段不同，判断不匹配
  if (urlList.length != patList.length) {
    isMatch = false
    return { isMatch, pathVars }
  }

  while (true) {
    // 提取出首个元素
    const u = urlList.shift()
    // 提取出首个元素
    const p = patList.shift()
    if (!u) {
      break
    }
    // 常数量忽略
    if (u === p) {
      continue
    }
    // 变量，即pattern中{}包括着的内容
    if (p.startsWith('{') && p.endsWith('}')) {
      const key = p.replace(/^\{|\}$/g, '')
      pathVars[key] = u
    }
    else if (u !== p) {
      isMatch = false
      break
    }
  }

  return { isMatch, pathVars }
}

// 获取大驼峰
// user_info -> UserInfo
function getBigHump(name) {
  const arr = (name || '').trim().split('_')
  return arr.map(str => str.substr(0, 1).toUpperCase() + str.substr(1)).join('')
}

// 获取小驼峰
// user_info -> userInfo
function getSmallHump(name) {
  const bigHump = getBigHump(name)
  return bigHump.substr(0, 1).toLowerCase() + bigHump.substr(1)
}

// 获取变量名字符串的snake-case形式
function getSnakeCase(name) {
  let result = ''
  for (let i = 0; i < name.length; i++) {
    const char = name[i]
    // 检测大写字母（A-Z）
    if (char >= 'A' && char <= 'Z') {
      // 非首字符时添加下划线
      if (i > 0) {
        result += '_'
      }
      // 将大写字母转换为小写并添加到结果
      result += char.toLowerCase()
    } else {
      // 小写字母或其他字符直接添加
      result += char
    }
  }
  return result
}

// https://johnresig.com/blog/javascript-micro-templating/
// Simple JavaScript Templating
// John Resig - https://johnresig.com/ - MIT Licensed
const tmpl = (function () {
  var cache = {}
  return function tmpl(str, data) {
    // Figure out if we're getting a template, or if we need to
    // load the template - and be sure to cache the result.
    var fn = !/\W/.test(str) ?
      cache[str] = cache[str] ||
      tmpl(document.getElementById(str).innerHTML) :

      // Generate a reusable function that will serve as a template
      // generator (and which will be cached).
      new Function("obj",
        "var p=[],print=function(){p.push.apply(p,arguments);};" +

        // Introduce the data as local variables using with(){}
        "with(obj){p.push('" +

        // Convert the template into pure JavaScript
        str
          .replace(/[\r\t\n]/g, " ")
          .split("<%").join("\t")
          .replace(/((^|%>)[^\t]*)'/g, "$1\r")
          .replace(/\t=(.*?)%>/g, "',$1,'")
          .split("\t").join("');")
          .split("%>").join("p.push('")
          .split("\r").join("\\'")
        + "');}return p.join('');")

    // Provide some basic currying to the user
    return data ? fn(data) : fn
  }
})()

export default {
  isEmpty,
  ishttp,
  substring,
  matchUrlPattern,
  getBigHump,
  getSmallHump,
  getSnakeCase,
  tmpl,
}

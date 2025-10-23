/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

/**
 * 项目定时器工具库
 */

import { Cron } from 'croner'

const tasks = new Map()

function addTask(name, task) {
  tasks.set(name, task)
}

function removeTask(name) {
  tasks.delete(name)
}

// 启动方法，全局只调用一次
function start(seconds = 30) {
  if (!/^\d+$/.test(seconds)) {
    throw (new Error(`seconds -> ${seconds} format error: should be integer`))
  }
  if (seconds < 1 || seconds > 60) {
    throw (new Error(`seconds -> ${seconds} value range overflow: should 1 ~ 60`))
  }

  // 防止任务重叠执行（上次未完成则跳过新触发）
  const job = new Cron(`*/${seconds} * * * * *`, {
    protect: true // 回调中若有异步操作时启用[1](@ref)
  }, async () => {
    await _loop()
    // console.log(Date.now())
  });
}

// 循环
async function _loop() {
  for (const [name, task] of tasks) {
    if (task) {
      await task()
    }
  }
}


export default {
  addTask,
  removeTask,
  start,
}

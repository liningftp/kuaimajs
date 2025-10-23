/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import crontab from './crontab'

export default function () {
  crontab.start('a')

  console.log('askfjdsfkjdsja')

  setTimeout(() => {
    crontab.addTask('aa', () => {
      console.log('aa')
    })
    setTimeout(() => {
      crontab.removeTask('aa')
    }, 3000)
  }, 5000)
}

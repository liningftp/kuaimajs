/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import moment from 'moment-timezone'

/**
 * 时间工具类
 * 
 */
class DateUtils {

  /**
   * 日期路径 即年/月/日 如2024/12/12
   * @return {String}
   */
  static datePath() {
    return moment().format("YYYYMMDD")
  }
}

export default DateUtils

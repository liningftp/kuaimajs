/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

import HttpStatus from './constant/HttpStatus'

/**
 * 操作消息提醒
 * 
 * @author ningli
 */
class ListResult {

  result = {}

  static serialVersionUID = 1

  /** 状态码 */
  static CODE_TAG = "code"

  /** 返回内容 */
  static MSG_TAG = "msg"

  /** 数据对象 */
  static DATA_TAG = "rows"

  constructor(code, msg, data) {
    this.result[this.constructor.CODE_TAG] = code
    this.result[this.constructor.MSG_TAG] = msg
    if (data) {
      this.result[this.constructor.DATA_TAG] = data
    }
  }

  static success(data, msg) {
    msg = msg || '操作成功'
    return new ListResult(HttpStatus.SUCCESS, msg, data)
  }

  /**
   * 返回警告消息
   *
   * @param msg 返回内容
   * @param data 数据对象
   * @return 警告消息
   */
  static warn(msg, data) {
    return new ListResult(HttpStatus.WARN, msg, data)
  }

  /**
   * 返回错误消息
   * 
   * @param code 状态码
   * @param msg 返回内容
   * @return 错误消息
   */
  static error(msg, data) {
    msg = msg || '操作失败'
    return new ListResult(HttpStatus.ERROR, msg, data)
  }

  /**
   * 是否为成功消息
   *
   * @return 结果
   */
  isSuccess() {
    return Objects.equals(HttpStatus.SUCCESS, this.get(CODE_TAG))
  }

  /**
   * 是否为警告消息
   *
   * @return 结果
   */
  isWarn() {
    return Objects.equals(HttpStatus.WARN, this.get(CODE_TAG))
  }

  /**
   * 是否为错误消息
   *
   * @return 结果
   */
  isError() {
    return Objects.equals(HttpStatus.ERROR, this.get(CODE_TAG))
  }

  /**
   * 方便链式调用
   *
   * @param key 键
   * @param value 值
   * @return 数据对象
   */
  put(key, value) {
    this.result[key] = value
    return this
  }

  stringify() {
    return JSON.stringify(this.result)
  }
}

export default ListResult

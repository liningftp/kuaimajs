/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

/**
 * 通用常量信息
 * 
 */
export default class Constants {
  /**
   * UTF-8 字符集
   */
  static UTF8 = "UTF-8";

  /**
   * GBK 字符集
   */
  static GBK = "GBK";

  /**
   * 系统语言
   */

  /**
   * www主域
   */
  static WWW = "www.";

  /**
   * http请求
   */
  static HTTP = "http://";

  /**
   * https请求
   */
  static HTTPS = "https://";

  /**
   * 通用成功标识
   */
  static SUCCESS = "0";

  /**
   * 通用失败标识
   */
  static FAIL = "1";

  /**
   * 登录成功
   */
  static LOGIN_SUCCESS = "Success";

  /**
   * 注销
   */
  static LOGOUT = "Logout";

  /**
   * 注册
   */
  static REGISTER = "Register";

  /**
   * 登录失败
   */
  static LOGIN_FAIL = "Error";

  /**
   * 所有权限标识
   */
  static ALL_PERMISSION = "*:*:*";

  /**
   * 管理员角色权限标识
   */
  static SUPER_ADMIN = "admin";

  /**
   * 角色权限分隔符
   */
  static ROLE_DELIMETER = ",";

  /**
   * 权限标识分隔符
   */
  static PERMISSION_DELIMETER = ",";

  /**
   * 验证码有效期（分钟）
   */
  static CAPTCHA_EXPIRATION = 1;

  /**
   * 令牌
   */
  static TOKEN = "token";

  /**
   * 令牌前缀
   */
  static TOKEN_PREFIX = "Bearer ";

  /**
   * 令牌前缀
   */
  static LOGIN_USER_KEY = "login_user_key";

  /**
   * 用户ID
   */
  static JWT_USERID = "userid";

  /**
   * 用户名称
   */
  // static JWT_USERNAME = Claims.SUBJECT;

  /**
   * 用户头像
   */
  static JWT_AVATAR = "logo";

  /**
   * 创建时间
   */
  static JWT_CREATED = "created";

  /**
   * 用户权限
   */
  static JWT_AUTHORITIES = "authorities";

  /**
   * 资源映射路径 前缀
   */
  static RESOURCE_PREFIX = "resources";

  /**
   * RMI 远程方法调用
   */
  static LOOKUP_RMI = "rmi:";

  /**
   * LDAP 远程方法调用
   */
  static LOOKUP_LDAP = "ldap:";

  /**
   * LDAPS 远程方法调用
   */
  static LOOKUP_LDAPS = "ldaps:";

}

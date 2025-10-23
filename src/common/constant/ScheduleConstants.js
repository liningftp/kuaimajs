/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

/**
 * 任务调度通用常量
 * 
 */
class ScheduleConstants {
  static TASK_CLASS_NAME = "TASK_CLASS_NAME";

  /** 执行目标key */
  static TASK_PROPERTIES = "TASK_PROPERTIES";

  /** 默认 */
  static MISFIRE_DEFAULT = "0";

  /** 立即触发执行 */
  static MISFIRE_IGNORE_MISFIRES = "1";

  /** 触发一次执行 */
  static MISFIRE_FIRE_AND_PROCEED = "2";

  /** 不触发立即执行 */
  static MISFIRE_DO_NOTHING = "3";

  // public enum Status
  // {
  //     /**
  //      * 正常
  //      */
  //     NORMAL("0"),
  //     /**
  //      * 暂停
  //      */
  //     PAUSE("1");

  //     private String value;

  //     private Status(String value)
  //     {
  //         this.value = value;
  //     }

  //     public String getValue()
  //     {
  //         return value;
  //     }
  // }
}

export default ScheduleConstants

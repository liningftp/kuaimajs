/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

class Snowflake {
  constructor(options = {}) {
    // 配置参数
    this.machineId = BigInt(options.machineId || 0);  // 机器ID（默认0，10位，范围0-1023）
    this.epoch = BigInt(options.epoch || 1672531200000); // 起始时间戳（2023-01-01）

    // 各部分的位长度
    this.TIMESTAMP_BITS = 41n;
    this.MACHINE_ID_BITS = 10n;
    this.SEQUENCE_BITS = 12n;

    // 最大值校验
    this.maxMachineId = (1n << this.MACHINE_ID_BITS) - 1n;
    if (this.machineId > this.maxMachineId) {
      throw new Error(`Machine ID must be between 0 and ${this.maxMachineId}`);
    }

    // 初始化序列号和时间戳
    this.sequence = 0n;
    this.lastTimestamp = 0n;

    // 位偏移配置
    this.timestampShift = this.MACHINE_ID_BITS + this.SEQUENCE_BITS;
    this.machineIdShift = this.SEQUENCE_BITS;
  }

  generate() {
    let timestamp = BigInt(Date.now());
    let currentTimestamp = timestamp - this.epoch;

    // 时钟回拨处理
    if (currentTimestamp < this.lastTimestamp) {
      throw new Error(`Clock moved backwards. Refusing to generate ID for ${this.lastTimestamp - currentTimestamp}ms`);
    }

    // 同一毫秒内递增序列号
    if (currentTimestamp === this.lastTimestamp) {
      this.sequence = (this.sequence + 1n) & ((1n << this.SEQUENCE_BITS) - 1n);
      if (this.sequence === 0n) {
        // 序列号用尽，等待下一毫秒
        while (currentTimestamp <= this.lastTimestamp) {
          timestamp = BigInt(Date.now());
          currentTimestamp = timestamp - this.epoch;
        }
      }
    } else {
      this.sequence = 0n; // 新时间戳重置序列号
    }

    this.lastTimestamp = currentTimestamp;

    // 组合成ID（使用BigInt避免溢出）
    const id = (currentTimestamp << this.timestampShift) |
      (this.machineId << this.machineIdShift) |
      this.sequence;

    return id.toString();
  }
}

export default Snowflake

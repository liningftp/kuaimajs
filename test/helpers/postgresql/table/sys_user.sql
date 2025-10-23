
-- Copyright (c) 2024-2025 liningftp@qq.com

-- ----------------------------
-- 用户表
-- ----------------------------
-- CREATE_TABLE_START
drop table if exists sys_user;

-- 创建性别枚举类型（可选，也可用CHECK约束），要先删除表后再创建枚举类型，否则如果旧表引用本类型，则无法再创建
drop type if exists sex_type;
create type sex_type AS ENUM (
  '',   -- 未知
  'f',  -- 女性
  'm'   -- 男性
);

create table sys_user (
-- FIELD_START
  user_id                          bigserial                          not null,                          -- 用户ID
  user_nick                        character varying(64)              default '',                        -- 用户昵称，用于外显，可以是汉字
  user_name                        character varying(64)              default '',                        -- 用户账号，英文+数字，不能是汉字
  password                         character varying(128)             default '',                        -- 密码
  sex                              sex_type                           default '',                        -- 用户性别（f女 m男 空未知）
  email                            character varying(128)             default '',                        -- 用户邮箱
  country_code                     character varying(32)              default '',                        -- 手机国家码
  phone_number                     character varying(32)              default '',                        -- 手机号码
  avatar_photo_ids                 text[]                             default '{}'::text[],              -- 头像图片id数组
  avatar_photo_data_json           jsonb                              default '{}',                      -- 头像图片数据对象
  login_ip                         character varying(128)             default '',                        -- 最后登录IP
  login_date                       timestamp with time zone,                                             -- 最后登录时间
  status                           char(1)                            default 'y',                       -- 帐号状态（y正常 n停用）'
  del_flag                         char(1)                            default 'n',                       -- 删除标志（n没有删除 y代表删除）
  create_by                        bigint                             default null,                      -- 创建者
  create_time                      timestamp with time zone,                                             -- 创建时间
  update_by                        bigint                             default null,                      -- 更新者
  update_time                      timestamp with time zone,                                             -- 更新时间
  remark                           character varying(512)             default null,                      -- 备注
-- FIELD_END
-- CONSTRAINT_START
  constraint pkey_sys_user primary key (user_id)
-- CONSTRAINT_END
);
comment on table sys_user is '用户表';
alter table if exists sys_user owner to kuaimajs;
alter sequence sys_user_user_id_seq restart with 10001;
-- CREATE_TABLE_END

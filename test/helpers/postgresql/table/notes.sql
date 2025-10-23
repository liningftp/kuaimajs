
-- Copyright (c) 2024-2025 liningftp@qq.com

-- ----------------------------
--  笔记表
-- ----------------------------
-- CREATE_TABLE_START
DROP INDEX IF EXISTS idx_notes_check_photo_trace_id_json_gin;
DROP INDEX IF EXISTS idx_notes_create_time;
drop table if exists notes;
create table notes (
-- FIELD_START
  notes_id                         character varying(64)              not null,                          -- 笔记ID
  title                            character varying(256)             not null,                          -- 笔记标题
  album_photo_ids                  text[]                             default '{}'::text[],              -- 图片id数组
  album_photo_data_json            jsonb                              default '{}',                      -- 图片属性json对象
  content                          text                               default '',                        -- 文章内容，支持富文本html
  content_photo_ids                text[]                             default '{}'::text[],              -- 联系方式中，图片ID数组
  content_photo_data_json          jsonb                              default '{}',                      -- 联系方式中，图片数据json
  creator_nick                     character varying(64)              default '',                        -- 创建者昵称
  creator_avatar                   character varying(256)             default '',                        -- 创建者头像图片地址
  check_text_error                 text                               default '',                        -- 审查text时，服务端发生错误，没有产生审查结果
  check_text_fail_result           text                               default '',                        -- 审查text后，失败的结果内容，成功时该字段为空，文本审核通过后才会进行图片审核
  check_photo_untreated_ids        text[]                             default '{}'::text[],              -- 审查photos时，微信端发生错误没有返回trace_id的photo_id，保存在这里后面需要重新提交审查
  check_photo_trace_id_json        jsonb                              default '{}',                      -- 审查photos后，photo_ids中每张图片对应一个trace_id都要经过微信安全审查，结果会异步通知到指定接口，根据trace_id来匹配结果 {'100':{'tracePass':'-1','photoId':'10001', 'photoUrl': ''}, ..}
  is_approved                      char(2)                            default '-1',                      -- y已审核, n未审核, -1表示初始状态
  approved_by                      character varying(64)              default '',                        -- 审核人
  approved_time                    timestamp with time zone,                                             -- 审核时间
  publish                          char(1)                            default 'y',                       -- y发布, n未发布
  del_flag                         char(1)                            default 'n',                       -- 删除标志（n没有删除 y代表删除）,
  create_by                        bigint                             default null,                      -- 创建者,
  create_time                      timestamp with time zone,                                             -- 创建时间,
  update_by                        bigint                             default null,                      -- 更新者,
  update_time                      timestamp with time zone,                                             -- 更新时间,
  remark                           character varying(512)             default null,                      -- 备注,
-- FIELD_END
-- CONSTRAINT_START
  constraint pkey_notes primary key (notes_id)
-- CONSTRAINT_END
);
comment on table notes is '笔记表';
alter table if exists notes owner to kuaimajs;
CREATE INDEX idx_notes_check_photo_trace_id_json_gin ON notes USING GIN (check_photo_trace_id_json);
CREATE INDEX idx_notes_create_time ON notes (create_time DESC); -- "查询latest"频繁，建立索引提速
-- CREATE_TABLE_END


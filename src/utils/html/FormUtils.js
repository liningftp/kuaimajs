/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

// Buffer没有原生split方法，这里创建一个实现类似split的功能
function bufferSplit(buffer, flag) {
  const parts = []
  let delimiterIndex = buffer.indexOf(Buffer.from(flag))

  // 如果找到了特征字符串,则进行分割
  if (delimiterIndex !== -1) {
    let start = 0;
    while (delimiterIndex !== -1) {
      // 提取分割后的数据片段
      const part = buffer.slice(start, delimiterIndex)
      parts.push(part);

      // 更新下次分割的起始位置
      start = delimiterIndex + flag.length

      // 查找下一个特征字符串的位置
      delimiterIndex = buffer.indexOf(Buffer.from(flag), start)
    }
    // 添加最后一个片段
    parts.push(buffer.slice(start))
  }

  return parts
}


/**
 * 
 * 
 * @param {*} req 
 * @param {Buffer} rawBody 
 * @return {fields, files}
 * 
------WebKitFormBoundaryB1l0PoJzNjHkGupV
Content-Disposition: form-data; name="files"; filename="big-box.jpg"
Content-Type: image/jpeg


------WebKitFormBoundaryB1l0PoJzNjHkGupV
Content-Disposition: form-data; name="files"; filename="small-box.jpg"
Content-Type: image/jpeg


------WebKitFormBoundaryB1l0PoJzNjHkGupV--
 */
function parseRawBodyToForm(req, rawBody) {
  const contentType = req.headers['content-type'] // multipart/form-data; boundary=----WebKitFormBoundaryiPvNPc03PxlU2UAp
  if (!contentType.startsWith('multipart/form-data')) {
    return null
  }
  const files = []
  const boundary = `--${req.headers['content-type'].split('; ')[1].split('=')[1]}`
  const parts = bufferSplit(rawBody, boundary)

  for (let i = 1; i < parts.length - 1; i++) {
    const part = parts[i];

    // 对part内容进行字符串和二进制分离
    const [descrition, fileContent] = bufferSplit(part, '\r\n\r\n')

    // console.log('@@ descrition -> ', descrition)

    // 从header中处理文件原始名称
    const filenameRegex = /filename="([^"]+)"/igm
    const filenameMatch = filenameRegex.exec(descrition.toString())
    const originalFilename = filenameMatch ? filenameMatch[1] : ''

    // 从header中提取出Content-Type
    const contentTypeRegex = /Content-Type: ([a-zA-Z\/]+)/igm
    const contentTypeMatch = contentTypeRegex.exec(descrition.toString())
    const mimetype = contentTypeMatch ? contentTypeMatch[1] : ''

    files.push({
      originalFilename,
      mimetype,
      size: fileContent.length,
      fileContent,
    })
  }

  return {
    files
  }
}


export default {
  parseRawBodyToForm,
}


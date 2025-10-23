/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-10-21 12:00:00 
 */

import os from 'os'
import gm from 'gm'

const platform = os.platform()

// console.log('@@ platform -> ', platform)

let imageMagick = null
if (platform == 'win32' || platform == 'darwin') {
  imageMagick = gm.subClass({ imageMagick: '7+' }) // for ImageMagick version 7+
}
else if (platform == 'linux') {
  imageMagick = gm.subClass({ imageMagick: true }) // for ImageMagick version < 7
}

// const photoPath = path.resolve(import.meta.dirname, '..', 'aaa.webp')
// const targetPath = path.resolve(import.meta.dirname, '..', 'bbb.jpg')
// console.log('@@  photoPath -> ', photoPath)
// console.log('@@  targetPath -> ', targetPath)

/**
 * 
 * @param {*} imagePath 
 * @param {*} outputPath 
 * @param {*} targetWidth 
 * @param {*} targetHeight 
 * @param {*} lossless 是否无损，如果无损，则保留完整图片，如果有损则裁切掉溢出的部分
 */
async function resizeAndCrop(imagePath, outputPath, targetWidth = 320, targetHeight = 240, lossless) {
  return new Promise((resolve, reject) => {
    // 打开原始图片
    const result = imageMagick(imagePath)
      .size((err, size) => {
        if (err) {
          console.error(err)
          reject()
          return
        }

        // 计算缩放比例
        let scaleRatio = 1
        if (lossless) {
          scaleRatio = Math.min(targetWidth / size.width, targetHeight / size.height)
        }
        else {
          scaleRatio = Math.max(targetWidth / size.width, targetHeight / size.height)
        }

        // 计算缩放后的尺寸
        const scaledWidth = Math.floor(size.width * scaleRatio)
        const scaledHeight = Math.floor(size.height * scaleRatio)

        // 计算中间裁剪区域的坐标
        const x = Math.floor((scaledWidth - targetWidth) / 2)
        const y = Math.floor((scaledHeight - targetHeight) / 2)

        // 缩放和裁剪图片
        imageMagick(imagePath)
          .resize(scaledWidth, scaledHeight)
          .crop(targetWidth, targetHeight, x, y)
          .write(outputPath, (err) => {
            if (err) {
              reject()
              console.error(err)
            } else {
              resolve()
              console.log('Image processed successfully!')
            }
          })
      })
  })
}

// // 使用示例
// resizeAndCrop(photoPath, targetPath, 320, 240)

export default {
  resizeAndCrop,
}

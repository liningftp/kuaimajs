import path from 'path'
import alias from '@rollup/plugin-alias'
import commonjs from '@rollup/plugin-commonjs'
import resolve from '@rollup/plugin-node-resolve'
import json from '@rollup/plugin-json'
import replace from '@rollup/plugin-replace'
import copy from 'rollup-plugin-copy'
import dotenv from 'dotenv'

const __dirname = path.resolve()

// 提取.env.XXX环境配置文件中的内容
const envPath = `.env.${(process.env.NODE_ENV || 'development').trim()}`
const result = (dotenv.config({
  'path': envPath
})).parsed
// 将.env.XXX中变量注入到import.meta.env
// const envs = {}
// for (const [k, v] of Object.entries(result)) {
//   envs['import.meta.env' + k] = JSON.stringify(v)
// }

const customResolver = resolve({
  extensions: ['.js', '.jsx', '.json']
});

export default {
  input: 'test/main.js',
  output: {
    format: 'esm',
    // file: 'dist-test/main.js', // 生成单文件时使用
    dir: 'dist-test/', // 多文件分包时使用
    chunkFileNames: 'chunks/[name]-[hash].js',
    manualChunks(id, { getModuleInfo, getModuleIds }) {
      if (id.includes('node_modules')) {
        if (id.includes('pg')) {
          return 'pg'
        }
        else if (id.includes('ejs')) {
          return 'ejs'
        }
        else {
          return 'vendor'
        }
      }
    }
  },
  plugins: [
    alias({
      entries: [
        { find: '@/kuaimajs', replacement: path.resolve(__dirname, './src') },
        { find: '@', replacement: path.resolve(__dirname, './test') },
      ],
      customResolver
    }),
    replace({
      // 设置 preventAssignment 为 true 以消除警告并避免潜在问题
      'preventAssignment': true,
      // ...envs
      'import.meta.env': JSON.stringify(result),
    }),
    commonjs(), // 可以使用commonjs格式的npm包，比如pg
    // 把依赖库打包进来
    resolve({
      preferBuiltins: true
    }),
    json(),
    // terser(), // 压缩代码，构建生产环境包时开启
    copy({
      targets: [
        { src: 'test/cert/*', dest: 'dist-test/cert' },
        { src: 'test/helpers/*', dest: 'dist-test/helpers' },
      ],
      verbose: false // Output copied items to console.
    })
  ]
}

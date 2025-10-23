import path from 'path'
import kuaimajs from "@/kuaimajs"
import router from '@/router'
import { initRoutes } from '@/router/routes'
import { HOST_NAME, LISTEN_PORT, CURRENT_TIMEZONE, SQL_TABLE_PATH, DATABASE_LIST } from '@/config'

function init() {
  const SQL_TABLE_DIR = path.join(import.meta.dirname, SQL_TABLE_PATH)
  console.log('### SQL_TABLE_DIR -> ', SQL_TABLE_DIR)
  const config = { HOST_NAME, LISTEN_PORT, CURRENT_TIMEZONE, SQL_TABLE_DIR, DATABASE_LIST }
  kuaimajs.init(config, router, initRoutes)
}

export default {
  init,
}


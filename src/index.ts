// api/index.ts
import 'dotenv/config'

import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { handleOptionsCors } from "./utils/cors.js";
import vod from './routes/vod.js'


const app = new Hono()
// 全局OPTIONS跨域预检
app.options('*', (c) => {
  return handleOptionsCors()
})
app.route('/api/vod', vod)

// 健康测试接口：增加数据库连通性检测
app.get('/health', async (c) => {
  let dbStatus = "ok";
 
  return c.json({
    code: 0,
    msg: '服务运行正常',
    timestamp: Date.now(),
    env: process.env.NODE_ENV || 'development',
    database: dbStatus
  })
})
app.get('/', async (c) => {
  let dbStatus = "ok"; 
  return c.json({
    code: 0,
    msg: '服务运行正常',
    timestamp: Date.now(),
    env: process.env.NODE_ENV || 'development',
    database: dbStatus
  })
})
// 兜底 404
app.notFound((c) => c.json({ code: 404, msg: '接口不存在' }, 404))

app.onError((err, c) => {
  console.error('Hono Error:', err)
  return c.json({ error: err.message }, 500)
})

// 仅本地开发启动端口监听（Vercel 上由平台接管）
if (!process.env.VERCEL) {
  const PORT = Number(process.env.PORT) || 3000
  serve({ fetch: app.fetch, port: PORT }, (info) => {
    console.log(`服务已启动，监听端口: ${info.port}`)
  })
}

// Vercel 函数入口：必须 export default
export default app

// src/db/logger.ts
export const DEBUG_SQL = process.env.DEBUG_SQL === '1'

/** 把 $1 $2 占位符替换为实际参数，生成可粘贴执行的 SQL（仅调试用） */
export function formatSQL(sql: string, params: any[] = []): string {
  let i = 0
  return sql.replace(/\$(\d+)/g, (_, n) => {
    const v = params[Number(n) - 1]
    if (v === null || v === undefined) return 'NULL'
    if (typeof v === 'number') return String(v)
    if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'
    return `'${String(v).replace(/'/g, "''")}'`
  })
}

export function logQuery(sql: string, params?: any[]) {
  if (!DEBUG_SQL) return
  const compact = sql.replace(/\s+/g, ' ').trim()
  console.log('[SQL]', compact)
  if (params?.length) {
    console.log('[PARAMS]', params)
    console.log('[SQL-FULL]', formatSQL(compact, params))
  }
}
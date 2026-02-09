/**
 * 伪搜索引擎 —— 关键词索引匹配
 */
import { searchIndex } from '../data/gameData.js'

/**
 * 搜索方法：模糊匹配关键词
 * @param {string} query - 用户输入的搜索词
 * @returns {Array} - 匹配到的结果列表
 */
export function search(query) {
  if (!query || !query.trim()) return []

  const q = query.trim().toLowerCase()
  const results = []
  const seen = new Set()

  // 精确匹配
  Object.entries(searchIndex).forEach(([keyword, pages]) => {
    if (keyword.toLowerCase() === q) {
      pages.forEach(p => {
        if (!seen.has(p.url)) {
          seen.add(p.url)
          results.push({ ...p, matchType: 'exact' })
        }
      })
    }
  })

  // 模糊匹配（包含关系）
  Object.entries(searchIndex).forEach(([keyword, pages]) => {
    if (keyword.toLowerCase().includes(q) || q.includes(keyword.toLowerCase())) {
      pages.forEach(p => {
        if (!seen.has(p.url)) {
          seen.add(p.url)
          results.push({ ...p, matchType: 'fuzzy' })
        }
      })
    }
  })

  return results
}

/**
 * 获取搜索建议（自动补全）
 */
export function getSuggestions(query) {
  if (!query || !query.trim()) return []
  const q = query.trim().toLowerCase()
  return Object.keys(searchIndex).filter(k => k.toLowerCase().includes(q))
}

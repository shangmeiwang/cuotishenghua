/**
 * 本地存储管理 —— localStorage + JSON
 * 数据结构：
 *   mastery: { V: { subCategory: level } }  知识点掌握度
 *   practiceHistory: [{ time, correct, category, subCategory }]  练习记录
 *   errorLog: [{ time, questionId, userAnswer, category, subCategory }]  错题日志
 *   reinforcementQueue: [{ category, subCategory, dueDate, count }]  间隔重复队列
 */

const KEYS = {
  MASTERY: 'cts_mastery',
  HISTORY: 'cts_history',
  ERRORS: 'cts_errors',
  REINFORCE: 'cts_reinforce',
  STATS: 'cts_stats'
}

function load(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.warn('存储失败:', e)
  }
}

/** 掌握度: { [category]: { [subCategory]: '未练习'|'易错'|'基本掌握'|'已掌握' } } */
export function getMastery() {
  return load(KEYS.MASTERY, {})
}

export function updateMastery(category, subCategory, result) {
  const mastery = getMastery()
  if (!mastery[category]) mastery[category] = {}

  const key = subCategory || '综合'
  const levels = ['未练习', '易错', '基本掌握', '已掌握']
  const current = levels.indexOf(mastery[category][key] || '未练习')

  let newLevel
  if (result === 'correct') {
    newLevel = Math.min(current + 1, 3)
  } else {
    newLevel = Math.max(current - 1, 0)
  }

  mastery[category][key] = levels[newLevel]
  save(KEYS.MASTERY, mastery)
  return mastery
}

/** 获取雷达图数据: { V: score, G: score, Lo: score, S: score } */
export function getRadarData() {
  const mastery = getMastery()
  const levelScore = { '未练习': 10, '易错': 35, '基本掌握': 65, '已掌握': 90 }
  const categories = ['V', 'G', 'Lo', 'S']
  const result = {}
  for (const cat of categories) {
    const sub = mastery[cat] || {}
    const scores = Object.values(sub).map(l => levelScore[l] || 10)
    result[cat] = scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : 10
  }
  return result
}

/** 练习历史 */
export function getHistory() {
  return load(KEYS.HISTORY, [])
}

export function addHistory(record) {
  const history = getHistory()
  history.push({ ...record, time: Date.now() })
  // 保留最近100条
  if (history.length > 100) history.shift()
  save(KEYS.HISTORY, history)
  return history
}

/** 获取正确率趋势（最近10次） */
export function getAccuracyTrend() {
  const history = getHistory()
  const recent = history.slice(-20)
  const groups = []
  let batch = []
  for (let i = 0; i < recent.length; i++) {
    batch.push(recent[i])
    if (batch.length >= 2 || i === recent.length - 1) {
      const correct = batch.filter(r => r.correct).length
      groups.push(Math.round((correct / batch.length) * 100))
      batch = []
    }
  }
  return groups.slice(-10)
}

/** 错题日志 */
export function getErrorLog() {
  return load(KEYS.ERRORS, [])
}

export function addError(record) {
  const errors = getErrorLog()
  errors.push({ ...record, time: Date.now() })
  if (errors.length > 200) errors.shift()
  save(KEYS.ERRORS, errors)
  return errors
}

/** 间隔重复队列 */
export function getReinforcementQueue() {
  return load(KEYS.REINFORCE, [])
}

export function addToReinforceQueue(item) {
  const queue = getReinforcementQueue()
  // 避免重复
  const exists = queue.find(q =>
    q.category === item.category && q.subCategory === item.subCategory
  )
  if (!exists) {
    queue.push({
      ...item,
      dueDate: Date.now(),
      count: 1,
      intervals: [0]  // 间隔天数：即时、1天后、3天后、7天后
    })
  } else {
    exists.count++
  }
  save(KEYS.REINFORCE, queue)
  return queue
}

export function getNextReinforcement() {
  const queue = getReinforcementQueue()
  const now = Date.now()
  // 找到到期且未完成的
  const due = queue.find(q => q.dueDate <= now)
  return due || null
}

export function markReinforcementDone(category, subCategory) {
  const queue = getReinforcementQueue()
  const item = queue.find(q => q.category === category && q.subCategory === subCategory)
  if (item) {
    const intervals = [0, 1, 3, 7, 14]
    const nextIdx = Math.min(item.count, intervals.length - 1)
    item.dueDate = Date.now() + intervals[nextIdx] * 24 * 60 * 60 * 1000
    item.lastPractice = Date.now()
    save(KEYS.REINFORCE, queue)
  }
}

/** 清除所有数据 */
export function clearAll() {
  Object.values(KEYS).forEach(k => localStorage.removeItem(k))
}

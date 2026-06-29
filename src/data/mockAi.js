/**
 * Mock AI 引擎 —— 模拟 LLM 的题目生成、错题归因和自适应出题
 * 
 * 生产环境可替换为真实 API（通义千问/文心一言/OpenAI）：
 * 只需替换 generateQuestions() / analyzeError() / generateReinforcement() 三个函数
 */

import { questionBank, reinforcementBank } from './questionBank.js'

/**
 * 从输入材料提取关键词
 */
function extractKeywords(text) {
  const keywordMap = {
    'testing effect': ['r001', 'r002'],
    'memory': ['r001', 'b001'],
    'retrieval': ['r001', 'b001'],
    'adept': ['r002'],
    'adapt': ['r002'],
    'principal': ['r005'],
    'principle': ['r005'],
    'comply': ['r004'],
    'sleep': ['r009'],
    'multitasking': ['r010'],
    'handwritten': ['r011'],
    'artificial intelligence': ['r012'],
    'language': ['r013'],
    'hypothesis': ['r014'],
    'spaced repetition': ['m001'],
    'smartphone': ['t001'],
    'practice': ['t002'],
    'confirmed': ['t003'],
    'cognitive': ['r001', 't003'],
    'grammar': ['t002', 'g001', 'g002'],
    'neuro': ['r010'],
    'attention': ['r010']
  }

  const matched = new Set()
  const lowerText = text.toLowerCase()
  for (const [kw, ids] of Object.entries(keywordMap)) {
    if (lowerText.includes(kw)) {
      ids.forEach(id => matched.add(id))
    }
  }
  return [...matched]
}

/**
 * 模拟 AI 出题 —— 根据材料和设置生成题目
 * @param {string} material - 输入材料
 * @param {string} level - 'CET4' | 'CET6'
 * @param {string[]} types - 题型列表 ['reading','bankedCloze','matching','translation']
 * @returns {Array} 生成的题目列表
 */
export function generateQuestions(material, level = 'CET4', types = ['reading']) {
  // 尝试从材料提取关键词匹配题目
  let matchedIds = extractKeywords(material)

  const questions = []
  const usedIds = new Set()

  // 1. 从匹配的题目中选取
  for (const type of types) {
    let pool = []
    switch (type) {
      case 'reading':
        pool = questionBank.reading
        break
      case 'bankedCloze':
        pool = questionBank.bankedCloze
        break
      case 'matching':
        pool = questionBank.matching
        break
      case 'translation':
        pool = questionBank.translation
        break
    }

    // 优先匹配关键词
    let candidates = pool.filter(q => matchedIds.includes(q.id))
    // 不足则随机补充
    if (candidates.length < 2) {
      const others = pool.filter(q => !matchedIds.includes(q.id))
      const shuffled = others.sort(() => Math.random() - 0.5)
      candidates = [...candidates, ...shuffled].slice(0, Math.min(4, pool.length))
    }

    for (const q of candidates) {
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id)
        questions.push({
          ...q,
          generatedFrom: matchedIds.includes(q.id) ? 'material' : 'bank',
          _userAnswer: null,
          _isCorrect: null
        })
      }
    }
  }

  // 如果没有匹配到任何题，随机选
  if (questions.length === 0) {
    const readingPool = questionBank.reading
    const picked = readingPool.sort(() => Math.random() - 0.5).slice(0, 3)
    picked.forEach(q => {
      questions.push({
        ...q,
        generatedFrom: 'bank',
        _userAnswer: null,
        _isCorrect: null
      })
    })
  }

  return questions
}

/**
 * 模拟 AI 错题归因分析
 * @param {Object} question - 题目对象
 * @param {number|string} userAnswer - 用户答案
 * @returns {Object} 归因结果
 */
export function analyzeError(question, userAnswer) {
  const isCorrect = checkAnswer(question, userAnswer)

  if (isCorrect) {
    return {
      isCorrect: true,
      category: null,
      subCategory: null,
      analysis: '回答正确！你已掌握该知识点。',
      suggestion: '继续保持，可以在强化练习中选择更高难度的题目。'
    }
  }

  // 返回题目预设的归因
  return {
    isCorrect: false,
    category: question.category || 'V',
    subCategory: question.subCategory || '综合',
    analysis: question.attribution || '需要进一步分析错误原因',
    suggestion: getCategorySuggestion(question.category)
  }
}

function getCategorySuggestion(category) {
  const map = {
    'V': '建议：针对该词汇类型做形近词/熟词生义专项练习，在上下文中记忆词汇。',
    'G': '建议：回顾相关语法规则，做该语法点的专项练习，注意从句结构和时态。',
    'Lo': '建议：做题时注意区分"文中明确说的"和"你推断的"，避免过度推断。先读题干再定位原文。',
    'S': '建议：遇到长难句先找主干(主语+谓语+宾语)，再分析修饰成分。'
  }
  return map[category] || '建议：针对薄弱点进行针对性练习。'
}

/**
 * 判断答案是否正确
 */
function checkAnswer(question, userAnswer) {
  if (typeof question.answer === 'number') {
    return parseInt(userAnswer) === question.answer
  }
  if (Array.isArray(question.answer)) {
    return JSON.stringify(userAnswer) === JSON.stringify(question.answer)
  }
  return String(userAnswer).trim() === String(question.answer).trim()
}

/**
 * 模拟 AI 自适应出题 —— 根据薄弱点生成同类型新题
 * @param {Object} weakPoint - { category, subCategory } 薄弱知识点
 * @returns {Object|null} 生成的强化题目
 */
export function generateReinforcement(weakPoint) {
  const { category, subCategory } = weakPoint

  const bank = reinforcementBank[category]
  if (!bank) return null

  // 优先匹配子类别
  let pool = subCategory && bank[subCategory]
    ? bank[subCategory]
    : Object.values(bank).flat()

  if (!pool || pool.length === 0) {
    // 同大类随机取
    pool = Object.values(bank).flat()
  }

  if (pool.length === 0) return null

  const pick = pool[Math.floor(Math.random() * pool.length)]
  return {
    ...pick,
    _userAnswer: null,
    _isCorrect: null,
    _isReinforcement: true,
    _targetCategory: category,
    _targetSubCategory: subCategory
  }
}

/**
 * 获取知识点分类说明
 */
export const categoryLabels = {
  V: { name: '词汇', icon: '📝', description: '包括核心词义辨析、固定搭配、熟词生义、形近词混淆' },
  G: { name: '语法', icon: '📐', description: '包括从句结构、时态语态、虚拟语气、非谓语动词' },
  Lo: { name: '逻辑', icon: '🧠', description: '包括因果推断、指代关系、主旨概括、过度推断' },
  S: { name: '长难句', icon: '📏', description: '包括嵌套从句、省略句、倒装结构' }
}

/**
 * 获取指定知识点类别的统计数据
 */
export function getCategoryStats(errorHistory) {
  const stats = { V: 0, G: 0, Lo: 0, S: 0, total: 0 }
  for (const record of errorHistory) {
    if (record.category && stats[record.category] !== undefined) {
      stats[record.category]++
      stats.total++
    }
  }
  return stats
}

<template>
  <div>
    <div class="card">
      <h3><span class="icon">📊</span> 答题总结</h3>
      <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:center;">
        <div style="text-align:center;">
          <div style="font-size:48px;font-weight:700;" :style="{ color: accuracy >= 60 ? 'var(--success)' : 'var(--accent)' }">
            {{ accuracy }}%
          </div>
          <div style="font-size:14px;color:var(--text-secondary);">正确率</div>
        </div>
        <div style="display:flex;gap:16px;flex-wrap:wrap;">
          <div class="badge badge-success">✓ {{ correctCount }} 正确</div>
          <div class="badge badge-error">✗ {{ wrongCount }} 错误</div>
        </div>
      </div>
    </div>

    <!-- 逐题归因 -->
    <div
      v-for="(r, i) in results"
      :key="i"
      class="card fade-in"
      :style="{ borderLeft: r.isCorrect ? '4px solid var(--success)' : '4px solid var(--accent)' }"
    >
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div style="flex:1;">
          <h4 style="margin-bottom:4px;">第 {{ i + 1 }}题 · {{ typeLabel(r.type) }}</h4>
          <p style="font-size:14px;color:var(--text-secondary);">{{ r.questionTitle }}</p>
        </div>
        <div>
          <span v-if="r.isCorrect" class="badge badge-success">✓ 正确</span>
          <span v-else class="badge badge-error">✗ 错误</span>
        </div>
      </div>

      <template v-if="!r.isCorrect">
        <div style="margin-top:12px;padding:12px;background:#fafafa;border-radius:10px;">
          <p style="font-size:14px;"><b>你的答案：</b>
            <span style="color:var(--accent);">{{ formatAnswer(r.userAnswer) }}</span>
          </p>
          <p style="font-size:14px;"><b>正确答案：</b>
            <span style="color:var(--success);">{{ formatAnswer(r.correctAnswer) }}</span>
          </p>
        </div>

        <div style="margin-top:12px;">
          <div class="attr-tags">
            <span class="attr-tag" :class="r.category">{{ categoryLabels[r.category]?.name || '未知' }}</span>
            <span v-if="r.subCategory" class="badge badge-warning">{{ r.subCategory }}</span>
          </div>
          <div style="margin-top:8px;padding:12px;background:#fff8e1;border-radius:10px;">
            <p style="font-size:14px;"><b>🔍 错因分析：</b>{{ r.analysis }}</p>
            <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;">💡 {{ r.suggestion }}</p>
          </div>
        </div>
      </template>
    </div>

    <!-- 薄弱知识点汇总 -->
    <div v-if="weakPoints.length > 0" class="card">
      <h3><span class="icon">⚠️</span> 薄弱知识点排行</h3>
      <div v-for="(wp, i) in weakPoints" :key="i" style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        <span style="font-size:18px;font-weight:700;min-width:24px;">{{ i + 1 }}.</span>
        <span class="attr-tag" :class="wp.category">{{ categoryLabels[wp.category]?.name }}</span>
        <span style="font-size:13px;color:var(--text-secondary);">{{ wp.subCategory }}</span>
        <span class="badge badge-error">{{ wp.count }}次</span>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
      <button class="btn btn-outline" @click="$emit('backQuiz')">◀ 返回题目</button>
      <button class="btn btn-primary" @click="$emit('goReinforce')" :disabled="weakPoints.length === 0">
        🎯 针对薄弱点强化练习
      </button>
      <button class="btn btn-success" @click="$emit('goDashboard')">📊 查看学习仪表盘</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { categoryLabels } from '../data/mockAi.js'

const props = defineProps({
  results: { type: Array, default: () => [] }
})

defineEmits(['goReinforce', 'goDashboard', 'backQuiz'])

const correctCount = computed(() => props.results.filter(r => r.isCorrect).length)
const wrongCount = computed(() => props.results.filter(r => !r.isCorrect).length)
const accuracy = computed(() => {
  if (props.results.length === 0) return 0
  return Math.round((correctCount.value / props.results.length) * 100)
})

const weakPoints = computed(() => {
  const map = {}
  for (const r of props.results) {
    if (!r.isCorrect && r.category) {
      const key = `${r.category}_${r.subCategory}`
      if (!map[key]) {
        map[key] = { category: r.category, subCategory: r.subCategory, count: 0 }
      }
      map[key].count++
    }
  }
  return Object.values(map).sort((a, b) => b.count - a.count)
})

function typeLabel(type) {
  const map = { reading: '仔细阅读', bankedCloze: '选词填空', matching: '长篇匹配', translation: '翻译' }
  return map[type] || type
}

function formatAnswer(answer) {
  if (Array.isArray(answer)) return answer.join(', ')
  if (typeof answer === 'object') return JSON.stringify(answer)
  return String(answer ?? '')
}
</script>

<template>
  <div>
    <div class="card">
      <h3><span class="icon">📊</span> 学习仪表盘</h3>
      <p style="font-size:14px;color:var(--text-secondary);">
        知识点掌握度雷达图 · 练习正确率趋势 · 薄弱知识点排行。数据基于你的练习历史实时追踪。
      </p>
    </div>

    <div class="dashboard-grid">
      <!-- 雷达图 -->
      <div class="chart-box">
        <h4 style="text-align:center;margin-bottom:8px;">📍 知识点掌握度</h4>
        <div ref="radarRef" style="height:320px;width:100%;"></div>
      </div>

      <!-- 正确率趋势 -->
      <div class="chart-box">
        <h4 style="text-align:center;margin-bottom:8px;">📈 练习正确率趋势</h4>
        <div ref="trendRef" style="height:320px;width:100%;"></div>
      </div>

      <!-- 薄弱排行 -->
      <div class="chart-box">
        <h4 style="text-align:center;margin-bottom:12px;">⚠️ 薄弱知识点排行</h4>
        <ul v-if="weaknessRank.length > 0" class="weakness-list">
          <li v-for="(w, i) in weaknessRank" :key="i">
            <div>
              <span style="font-weight:600;">{{ i + 1 }}.</span>
              <span class="attr-tag" :class="w.category" style="margin-left:8px;">{{ categoryLabels[w.category]?.name }}</span>
              {{ w.subCategory }}
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge badge-error">{{ w.count }}次</span>
              <span class="mastery-level" :class="w.level">{{ w.level }}</span>
            </div>
          </li>
        </ul>
        <div v-else style="text-align:center;padding:40px;color:var(--success);">
          <p>🎉 暂无薄弱知识点</p>
        </div>
      </div>

      <!-- 统计卡片 -->
      <div class="chart-box">
        <h4 style="text-align:center;margin-bottom:12px;">📋 练习统计</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div style="text-align:center;padding:16px;background:#f0f8ff;border-radius:10px;">
            <div style="font-size:28px;font-weight:700;color:var(--primary);">{{ stats.total }}</div>
            <div style="font-size:13px;color:var(--text-secondary);">总练习次数</div>
          </div>
          <div style="text-align:center;padding:16px;background:#f0fff0;border-radius:10px;">
            <div style="font-size:28px;font-weight:700;color:var(--success);">{{ stats.accuracy }}%</div>
            <div style="font-size:13px;color:var(--text-secondary);">正确率</div>
          </div>
          <div style="text-align:center;padding:16px;background:#fff8e1;border-radius:10px;">
            <div style="font-size:28px;font-weight:700;color:var(--warning);">{{ masteredCount }}</div>
            <div style="font-size:13px;color:var(--text-secondary);">已掌握知识点</div>
          </div>
          <div style="text-align:center;padding:16px;background:#ffe8e8;border-radius:10px;">
            <div style="font-size:28px;font-weight:700;color:var(--accent);">{{ weakCount }}</div>
            <div style="font-size:13px;color:var(--text-secondary);">待强化知识点</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, nextTick } from 'vue'
import * as echarts from 'echarts'
import { getRadarData, getAccuracyTrend, getHistory, getMastery } from '../utils/storage.js'
import { categoryLabels } from '../data/mockAi.js'

defineEmits(['startNew'])

const radarRef = ref(null)
const trendRef = ref(null)

const weaknessRank = computed(() => {
  const history = getHistory()
  const errorMap = {}
  for (const h of history) {
    if (!h.correct && h.category) {
      const key = `${h.category}_${h.subCategory}`
      if (!errorMap[key]) {
        errorMap[key] = { category: h.category, subCategory: h.subCategory || '综合', count: 0 }
      }
      errorMap[key].count++
    }
  }

  const mastery = getMastery()
  const levelOrder = { '未练习': 0, '易错': 1, '基本掌握': 2, '已掌握': 3 }

  return Object.values(errorMap)
    .map(w => {
      const m = mastery[w.category] || {}
      const subM = m[w.subCategory] || '未练习'
      return { ...w, level: subM, levelScore: levelOrder[subM] || 0 }
    })
    .sort((a, b) => b.count - a.count || a.levelScore - b.levelScore)
})

const stats = computed(() => {
  const history = getHistory()
  const total = history.length
  const correct = history.filter(h => h.correct).length
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0
  return { total, accuracy }
})

const masteredCount = computed(() => {
  const mastery = getMastery()
  let count = 0
  for (const cat of Object.values(mastery)) {
    for (const level of Object.values(cat)) {
      if (level === '已掌握') count++
    }
  }
  return count
})

const weakCount = computed(() => {
  const mastery = getMastery()
  let count = 0
  for (const cat of Object.values(mastery)) {
    for (const level of Object.values(cat)) {
      if (level === '易错') count++
    }
  }
  return count
})

function initRadarChart() {
  if (!radarRef.value) return
  const chart = echarts.init(radarRef.value)
  const data = getRadarData()

  chart.setOption({
    tooltip: {},
    radar: {
      indicator: [
        { name: '词汇 (V)', max: 100 },
        { name: '语法 (G)', max: 100 },
        { name: '逻辑 (Lo)', max: 100 },
        { name: '长难句 (S)', max: 100 }
      ],
      shape: 'circle',
      center: ['50%', '55%'],
      radius: '70%',
      axisName: { fontSize: 12 }
    },
    series: [{
      type: 'radar',
      data: [{
        value: [data.V, data.G, data.Lo, data.S],
        name: '当前掌握度',
        areaStyle: { color: 'rgba(39, 174, 96, 0.25)' },
        lineStyle: { color: '#27ae60', width: 2 },
        itemStyle: { color: '#27ae60' }
      }],
      symbol: 'circle',
      symbolSize: 6
    }]
  })

  window.addEventListener('resize', () => chart.resize())
}

function initTrendChart() {
  if (!trendRef.value) return
  const chart = echarts.init(trendRef.value)
  const data = getAccuracyTrend()

  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: data.map((_, i) => `${i + 1}`),
      axisLabel: { fontSize: 11 },
      name: '练习批次'
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { formatter: '{value}%' },
      name: '正确率'
    },
    series: [{
      data,
      type: 'line',
      smooth: true,
      lineStyle: { color: '#3498db', width: 2 },
      itemStyle: { color: '#3498db' },
      areaStyle: { color: 'rgba(52, 152, 219, 0.15)' },
      markLine: {
        silent: true,
        data: [{ yAxis: 60, lineStyle: { color: '#e74c3c', type: 'dashed' }, label: { formatter: '60% 及格线' } }]
      }
    }],
    grid: { top: 20, bottom: 30, left: 40, right: 20 }
  })

  window.addEventListener('resize', () => chart.resize())
}

onMounted(async () => {
  await nextTick()
  initRadarChart()
  initTrendChart()
})
</script>

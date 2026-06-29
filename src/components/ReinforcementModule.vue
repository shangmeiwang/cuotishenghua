<template>
  <div>
    <div class="card">
      <h3><span class="icon">🎯</span> 自适应强化练习</h3>
      <p style="font-size:14px;color:var(--text-secondary);">
        基于你的薄弱知识点，AI 生成针对性题目。采用间隔重复策略：即时练 → 1天后复练 → 3天后再练 → 直到掌握。
      </p>
    </div>

    <!-- 选择薄弱点 -->
    <div v-if="!currentReinforce && !completed" class="card">
      <h4>请选择要强化的知识点：</h4>
      <div v-if="weakPoints.length > 0" style="display:flex;flex-direction:column;gap:8px;">
        <div
          v-for="(wp, i) in weakPoints"
          :key="i"
          class="option-item"
          @click="startReinforce(wp)"
          style="cursor:pointer;"
        >
          <span style="font-size:14px;font-weight:600;">{{ i + 1 }}.</span>
          <span class="attr-tag" :class="wp.category">{{ categoryLabels[wp.category]?.name }}</span>
          <span style="flex:1;">{{ wp.subCategory }}</span>
          <span class="badge badge-error">{{ wp.count }}次错误</span>
          <span style="font-size:18px;">→</span>
        </div>
      </div>
      <div v-else style="text-align:center;padding:20px;">
        <p style="color:var(--success);font-size:16px;">🎉 没有发现薄弱点，你已全部掌握！</p>
      </div>
    </div>

    <!-- 强化题目 -->
    <div v-if="currentReinforce" class="card fade-in">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
        <span class="attr-tag" :class="currentReinforce._targetCategory">
          {{ categoryLabels[currentReinforce._targetCategory]?.name }}
        </span>
        <span class="badge badge-warning">{{ currentReinforce._targetSubCategory }}</span>
        <span class="badge badge-info">强化题</span>
      </div>

      <template v-if="currentReinforce.passage">
        <div style="background:#f8f9fa;padding:16px;border-radius:10px;margin-bottom:16px;font-size:14px;line-height:1.7;border-left:4px solid var(--warning);">
          {{ currentReinforce.passage }}
        </div>
      </template>

      <h4 style="margin-bottom:12px;">📖 {{ currentReinforce.question }}</h4>

      <div class="options-list">
        <div
          v-for="(opt, oi) in currentReinforce.options"
          :key="oi"
          class="option-item"
          :class="{
            selected: selectedAnswer === oi && !answered,
            correct: answered && oi === currentReinforce.answer,
            wrong: answered && selectedAnswer === oi && oi !== currentReinforce.answer
          }"
          @click="selectOption(oi)"
        >
          <div class="radio"></div>
          <span class="option-text">{{ opt }}</span>
        </div>
      </div>

      <!-- 反馈 -->
      <div v-if="answered" style="margin-top:16px;padding:12px;border-radius:10px;"
        :style="{ background: isCorrect ? '#d4edda' : '#ffe0e0' }">
        <p style="font-size:14px;">
          <b>{{ isCorrect ? '✅ 正确！' : '❌ 错误' }}</b>
        </p>
        <p style="font-size:13px;margin-top:4px;">{{ currentReinforce.attribution }}</p>
      </div>

      <div style="margin-top:16px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button v-if="!answered" class="btn btn-primary" :disabled="selectedAnswer === null" @click="submitAnswer">
          📥 提交
        </button>
        <button v-if="answered" class="btn btn-primary" @click="nextReinforce">
          ▶ 下一题
        </button>
      </div>
    </div>

    <!-- 完成 -->
    <div v-if="completed" class="card" style="text-align:center;">
      <p style="font-size:24px;">🎉</p>
      <h3>强化练习完成！</h3>
      <p style="font-size:14px;color:var(--text-secondary);margin:12px 0;">
        本次练习结果已记录。系统将在 1天后提醒你对这些薄弱点进行复练。
      </p>
      <button class="btn btn-success" @click="$emit('complete')">📊 查看学习仪表盘</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { generateReinforcement, categoryLabels } from '../data/mockAi.js'
import { addHistory, updateMastery, addToReinforceQueue, markReinforcementDone } from '../utils/storage.js'

const props = defineProps({
  weakPoints: { type: Array, default: () => [] }
})

const emit = defineEmits(['complete', 'back'])

const currentReinforce = ref(null)
const selectedAnswer = ref(null)
const answered = ref(false)
const isCorrect = ref(false)
const completed = ref(false)
const practicedPoints = ref(new Set())

function startReinforce(wp) {
  const q = generateReinforcement({ category: wp.category, subCategory: wp.subCategory })
  if (q) {
    currentReinforce.value = q
    selectedAnswer.value = null
    answered.value = false
    isCorrect.value = false
  }
}

function selectOption(oi) {
  if (answered.value) return
  selectedAnswer.value = oi
}

function submitAnswer() {
  if (selectedAnswer.value === null || !currentReinforce.value) return
  answered.value = true
  isCorrect.value = selectedAnswer.value === currentReinforce.value.answer

  const cat = currentReinforce.value._targetCategory
  const sub = currentReinforce.value._targetSubCategory

  addHistory({
    correct: isCorrect.value,
    category: cat,
    subCategory: sub,
    isReinforcement: true
  })

  updateMastery(cat, sub, isCorrect.value ? 'correct' : 'wrong')

  if (isCorrect.value) {
    markReinforcementDone(cat, sub)
    practicedPoints.value.add(`${cat}_${sub}`)
  } else {
    addToReinforceQueue({ category: cat, subCategory: sub })
  }
}

function nextReinforce() {
  // 找下一个未练习的薄弱点
  const next = props.weakPoints.find(wp =>
    !practicedPoints.value.has(`${wp.category}_${wp.subCategory}`)
  )
  if (next) {
    startReinforce(next)
  } else {
    currentReinforce.value = null
    completed.value = true
  }
}
</script>

<template>
  <div class="app-container">
    <!-- 头部 -->
    <header class="app-header">
      <h1>🌸 错题生花 · 四六级自适应练习</h1>
      <p>把每道错题变成专属教练——输入材料→AI出题→答题→归因→再练，直到真正掌握</p>
    </header>

    <!-- 步骤条 -->
    <div class="steps-bar">
      <div
        v-for="(step, i) in steps"
        :key="i"
        class="step-dot"
        :class="{ active: currentStep === i, done: currentStep > i }"
        @click="currentStep = i"
        :title="step.label"
      >
        {{ step.icon }}
      </div>
    </div>

    <!-- 内容区 -->
    <div class="fade-in" :key="currentStep">
      <!-- Step 0: 材料输入 -->
      <MaterialInput
        v-if="currentStep === 0"
        :initial-material="material"
        @confirm="onMaterialConfirm"
      />

      <!-- Step 1: 题目生成+答题 -->
      <QuizModule
        v-if="currentStep === 1"
        :questions="questions"
        @answer="onAnswer"
        @finish="onQuizFinish"
        @regenerate="onRegenerate"
      />

      <!-- Step 2: 错题归因 -->
      <AttributionModule
        v-if="currentStep === 2"
        :results="quizResults"
        @go-reinforce="currentStep = 3"
        @go-dashboard="currentStep = 4"
        @back-quiz="currentStep = 1"
      />

      <!-- Step 3: 自适应强化 -->
      <ReinforcementModule
        v-if="currentStep === 3"
        :weak-points="weakPoints"
        @complete="currentStep = 4"
        @back="currentStep = 2"
      />

      <!-- Step 4: 学习仪表盘 -->
      <Dashboard
        v-if="currentStep === 4"
        @start-new="onStartNew"
      />
    </div>

    <!-- 重置按钮 -->
    <div style="text-align:center; margin-top:24px; padding-bottom:40px;">
      <button class="btn btn-outline btn-sm" @click="onStartNew">
        🔄 重新开始
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import MaterialInput from './components/MaterialInput.vue'
import QuizModule from './components/QuizModule.vue'
import AttributionModule from './components/AttributionModule.vue'
import ReinforcementModule from './components/ReinforcementModule.vue'
import Dashboard from './components/Dashboard.vue'
import { generateQuestions, analyzeError } from './data/mockAi.js'
import { addHistory, addError, updateMastery } from './utils/storage.js'

const steps = [
  { icon: '📄', label: '输入材料' },
  { icon: '✏️', label: '做题' },
  { icon: '🔍', label: '错因分析' },
  { icon: '🎯', label: '强化练习' },
  { icon: '📊', label: '学习仪表盘' }
]

const currentStep = ref(0)
const material = ref('')
const questions = ref([])
const quizResults = ref([])
const currentQuestionIndex = ref(0)

const weakPoints = computed(() => {
  const points = []
  for (const r of quizResults.value) {
    if (!r.isCorrect && r.category) {
      const existing = points.find(p => p.category === r.category && p.subCategory === r.subCategory)
      if (existing) {
        existing.count++
      } else {
        points.push({ category: r.category, subCategory: r.subCategory, count: 1 })
      }
    }
  }
  return points.sort((a, b) => b.count - a.count)
})

function onMaterialConfirm({ text, level, types }) {
  material.value = text
  questions.value = generateQuestions(text, level, types)
  quizResults.value = []
  currentQuestionIndex.value = 0
  currentStep.value = 1
}

function onAnswer({ questionIndex, userAnswer }) {
  const q = questions.value[questionIndex]
  const result = analyzeError(q, userAnswer)

  quizResults.value[questionIndex] = {
    questionId: q.id,
    questionTitle: q.question || q.passage?.substring(0, 60),
    type: q.type,
    userAnswer,
    correctAnswer: q.answer,
    isCorrect: result.isCorrect,
    category: result.category,
    subCategory: result.subCategory,
    analysis: result.analysis,
    suggestion: result.suggestion
  }

  // 存历史
  addHistory({
    correct: result.isCorrect,
    category: result.category || 'unknown',
    subCategory: result.subCategory || '综合'
  })

  // 存错题
  if (!result.isCorrect && result.category) {
    addError({
      questionId: q.id,
      userAnswer,
      category: result.category,
      subCategory: result.subCategory,
      analysis: result.analysis
    })
    updateMastery(result.category, result.subCategory, 'wrong')
  } else if (result.isCorrect && result.category) {
    updateMastery(result.category, result.subCategory, 'correct')
  }
}

function onQuizFinish() {
  currentStep.value = 2
}

function onRegenerate() {
  if (material.value) {
    questions.value = generateQuestions(material.value, 'CET4', ['reading'])
    quizResults.value = []
    currentQuestionIndex.value = 0
  }
}

function onStartNew() {
  material.value = ''
  questions.value = []
  quizResults.value = []
  currentStep.value = 0
}
</script>

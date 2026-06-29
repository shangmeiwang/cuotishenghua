<template>
  <div>
    <!-- 进度 -->
    <div class="card" style="text-align:center;">
      <div style="font-size:14px;color:var(--text-secondary);margin-bottom:8px;">
        第 {{ currentIndex + 1 }} / {{ questions.length }} 题
        <span v-if="questions[currentIndex]" style="margin-left:12px;">
          <span class="badge badge-info">{{ typeLabel(questions[currentIndex].type) }}</span>
        </span>
      </div>
      <div style="background:#e0e0e0;border-radius:4px;height:6px;overflow:hidden;">
        <div
          :style="{ width: ((currentIndex + 1) / questions.length * 100) + '%', background: 'var(--primary)', height: '100%', transition: 'width 0.3s' }"
        ></div>
      </div>
    </div>

    <!-- 题目 -->
    <div v-if="currentQuestion" class="card fade-in">
      <!-- 仔细阅读 -->
      <template v-if="currentQuestion.type === 'reading'">
        <div v-if="currentQuestion.passage" style="background:#f8f9fa;padding:16px;border-radius:10px;margin-bottom:16px;font-size:15px;line-height:1.8;border-left:4px solid var(--primary);">
          {{ currentQuestion.passage }}
        </div>
        <h3 style="margin-bottom:16px;">📖 {{ currentQuestion.question }}</h3>
        <div class="options-list">
          <div
            v-for="(opt, oi) in currentQuestion.options"
            :key="oi"
            class="option-item"
            :class="{
              selected: selectedAnswer === oi && !answered,
              correct: answered && oi === currentQuestion.answer,
              wrong: answered && selectedAnswer === oi && oi !== currentQuestion.answer
            }"
            @click="selectOption(oi)"
          >
            <div class="radio"></div>
            <span class="option-text">{{ opt }}</span>
            <span v-if="answered && oi === currentQuestion.answer" style="color:var(--success);font-weight:600;">✓</span>
            <span v-if="answered && selectedAnswer === oi && oi !== currentQuestion.answer" style="color:var(--accent);font-weight:600;">✗</span>
          </div>
        </div>
      </template>

      <!-- 选词填空 -->
      <template v-if="currentQuestion.type === 'bankedCloze'">
        <div style="background:#f8f9fa;padding:16px;border-radius:10px;margin-bottom:16px;font-size:15px;line-height:2.2;border-left:4px solid var(--primary);">
          <span v-for="(word, wi) in clozeParts" :key="wi">
            <template v-if="word.isBlank">
              <span class="badge" :class="blankClass(wi)" style="margin:0 2px;font-size:14px;">
                {{ blanks[blankIndex(wi)]?.text || '___' }}
              </span>
            </template>
            <template v-else>{{ word.text }}</template>
          </span>
        </div>
        <div style="margin-top:12px;">
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:8px;">词库（15选{{ blanksNeeded }}）：</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span
              v-for="(w, wi) in currentQuestion.wordBank"
              :key="wi"
              class="badge"
              :class="blankBadgeClass(wi)"
              style="cursor:pointer;font-size:14px;"
              @click="selectWord(wi)"
            >
              {{ w }}
            </span>
          </div>
        </div>
        <div v-if="answered" style="margin-top:16px;padding:12px;background:#f0f8ff;border-radius:10px;">
          <p style="font-size:14px;"><b>正确答案：</b>
            <span v-for="(a, ai) in currentQuestion.answers" :key="ai">
              {{ currentQuestion.wordBank[a] }}<span v-if="ai < currentQuestion.answers.length - 1">, </span>
            </span>
          </p>
        </div>
      </template>

      <!-- 长篇匹配 -->
      <template v-if="currentQuestion.type === 'matching'">
        <div style="background:#f8f9fa;padding:16px;border-radius:10px;margin-bottom:16px;font-size:14px;line-height:1.7;max-height:300px;overflow-y:auto;white-space:pre-wrap;font-family:monospace;">
          {{ currentQuestion.passage }}
        </div>
        <div v-for="(mq, mqi) in currentQuestion.questions" :key="mqi" style="margin-bottom:16px;">
          <p style="font-size:14px;margin-bottom:8px;"><b>{{ mqi + 1 }}.</b> {{ mq.q }}</p>
          <div style="display:flex;gap:8px;">
            <button
              v-for="letter in ['A','B','C','D','E','F','G']"
              :key="letter"
              class="btn btn-sm"
              :class="matchingAnswer[mqi] === letter ? 'btn-primary' : 'btn-outline'"
              @click="setMatchingAnswer(mqi, letter)"
              :style="{ minWidth: '44px' }"
            >
              {{ letter }}
            </button>
          </div>
          <div v-if="answered && matchingAnswer[mqi]" style="margin-top:4px;font-size:13px;">
            <span :class="matchingAnswer[mqi] === mq.answer ? 'badge badge-success' : 'badge badge-error'">
              {{ matchingAnswer[mqi] === mq.answer ? '✓' : '✗' }} 正确答案: {{ mq.answer }}
            </span>
          </div>
        </div>
      </template>

      <!-- 翻译 -->
      <template v-if="currentQuestion.type === 'translation'">
        <div style="background:#f8f9fa;padding:16px;border-radius:10px;margin-bottom:16px;font-size:16px;font-weight:600;">
          🇨🇳 {{ currentQuestion.chinese }}
        </div>
        <textarea
          v-model="translationAnswer"
          rows="4"
          placeholder="请输入你的英文翻译……"
          :disabled="answered"
          style="font-size:15px;"
        ></textarea>
        <div v-if="answered" style="margin-top:12px;padding:12px;background:#f0f8ff;border-radius:10px;">
          <p style="font-size:14px;"><b>参考译文：</b></p>
          <p style="font-size:14px;color:var(--success);">{{ currentQuestion.reference }}</p>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;">
            <b>要点：</b>{{ currentQuestion.keyPoints?.join('；') }}
          </p>
        </div>
      </template>

      <!-- 提交/下一题按钮 -->
      <div style="margin-top:20px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button
          v-if="!answered"
          class="btn btn-primary"
          :disabled="!canSubmit"
          @click="submitAnswer"
        >
          📥 提交答案
        </button>
        <button
          v-if="answered && currentIndex < questions.length - 1"
          class="btn btn-primary"
          @click="nextQuestion"
        >
          ▶ 下一题
        </button>
        <button
          v-if="answered && currentIndex === questions.length - 1"
          class="btn btn-success"
          @click="finishQuiz"
        >
          ✅ 查看错因分析
        </button>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="!currentQuestion" class="card" style="text-align:center;padding:60px;">
      <p style="font-size:18px;color:var(--text-secondary);">出题遇到问题，请返回重新生成</p>
      <button class="btn btn-outline" @click="$emit('regenerate')" style="margin-top:12px;">🔄 重新生成</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  questions: { type: Array, default: () => [] }
})

const emit = defineEmits(['answer', 'finish', 'regenerate'])

const currentIndex = ref(0)
const selectedAnswer = ref(null)
const answered = ref(false)
const matchingAnswer = ref({})
const translationAnswer = ref('')
const blanks = ref([])
const currentBlank = ref(0)

const currentQuestion = computed(() => props.questions[currentIndex.value] || null)

const blanksNeeded = computed(() => {
  if (!currentQuestion.value || currentQuestion.value.type !== 'bankedCloze') return 0
  return currentQuestion.value.answers?.length || 5
})

const clozeParts = computed(() => {
  if (!currentQuestion.value || currentQuestion.value.type !== 'bankedCloze') return []
  const text = currentQuestion.value.passage
  const parts = []
  let lastIdx = 0
  const regex = /___/g
  let match
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push({ text: text.substring(lastIdx, match.index), isBlank: false })
    }
    parts.push({ isBlank: true })
    lastIdx = match.index + 3
  }
  if (lastIdx < text.length) {
    parts.push({ text: text.substring(lastIdx), isBlank: false })
  }
  return parts
})

function blankIndex(index) {
  let count = 0
  for (let i = 0; i < index; i++) {
    if (clozeParts.value[i]?.isBlank) count++
  }
  return count
}

function blankClass(index) {
  const bi = blankIndex(index)
  if (!answered.value) return 'badge-info'
  const correct = currentQuestion.value.answers
  return blanks.value[bi]?.index === correct[bi] ? 'badge-success' : 'badge-error'
}

function blankBadgeClass(wi) {
  if (!answered.value) return 'badge-info'
  const used = blanks.value.some(b => b.index === wi)
  if (used && !currentQuestion.value.answers.includes(wi)) return 'badge-error'
  if (used && currentQuestion.value.answers.includes(wi)) return 'badge-success'
  return ''
}

const canSubmit = computed(() => {
  if (!currentQuestion.value) return false
  switch (currentQuestion.value.type) {
    case 'reading': return selectedAnswer.value !== null
    case 'bankedCloze': return blanks.value.length === blanksNeeded.value
    case 'matching': return Object.keys(matchingAnswer.value).length === (currentQuestion.value.questions?.length || 0)
    case 'translation': return translationAnswer.value.trim().length > 0
    default: return false
  }
})

function selectOption(oi) {
  if (answered.value) return
  selectedAnswer.value = oi
}

function selectWord(wi) {
  if (answered.value) return
  if (blanks.value.some(b => b.index === wi)) {
    // 取消选择
    blanks.value = blanks.value.filter(b => b.index !== wi)
    return
  }
  if (blanks.value.length >= blanksNeeded.value) return
  blanks.value.push({ index: wi, text: currentQuestion.value.wordBank[wi] })
}

function setMatchingAnswer(qi, letter) {
  if (answered.value) return
  matchingAnswer.value = { ...matchingAnswer.value, [qi]: letter }
}

function submitAnswer() {
  if (!canSubmit.value) return

  let userAnswer
  switch (currentQuestion.value.type) {
    case 'reading':
      userAnswer = selectedAnswer.value
      break
    case 'bankedCloze':
      userAnswer = blanks.value.map(b => b.index)
      break
    case 'matching':
      userAnswer = Object.entries(matchingAnswer.value).map(([qi, letter]) => ({ qi: parseInt(qi), letter }))
      break
    case 'translation':
      userAnswer = translationAnswer.value
      break
  }

  answered.value = true
  emit('answer', { questionIndex: currentIndex.value, userAnswer })
}

function nextQuestion() {
  currentIndex.value++
  resetState()
}

function finishQuiz() {
  emit('finish')
}

function resetState() {
  selectedAnswer.value = null
  answered.value = false
  matchingAnswer.value = {}
  translationAnswer.value = ''
  blanks.value = []
}

function typeLabel(type) {
  const map = { reading: '仔细阅读', bankedCloze: '选词填空', matching: '长篇匹配', translation: '段落翻译' }
  return map[type] || type
}

watch(() => props.questions, () => {
  currentIndex.value = 0
  resetState()
})
</script>

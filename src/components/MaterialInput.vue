<template>
  <div>
    <!-- 功能介绍卡片 -->
    <div class="card">
      <h3><span class="icon">💡</span> 使用说明</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;font-size:14px;color:var(--text-secondary);">
        <div>📄 <b>粘贴材料</b>：英文文章、句子或单词列表</div>
        <div>🤖 <b>AI 出题</b>：生成四六级标准题型试题</div>
        <div>✏️ <b>在线答题</b>：即时判分与反馈</div>
        <div>🔍 <b>错因分析</b>：归因到词汇/语法/逻辑/长难句</div>
        <div>🎯 <b>强化练习</b>：间隔重复，直到掌握</div>
        <div>📊 <b>学习仪表盘</b>：掌握度雷达图+趋势追踪</div>
      </div>
    </div>

    <!-- 材料输入 -->
    <div class="card">
      <h3><span class="icon">📄</span> 第一步：输入学习材料</h3>
      <textarea
        v-model="inputText"
        rows="6"
        placeholder="粘贴一段英文文章、阅读理解段落、句子或单词列表……&#10;&#10;示例：&#10;The testing effect, a well-documented phenomenon in cognitive psychology, suggests that the act of retrieving information from memory actually strengthens the memory trace. Even when retrieval is effortful or incomplete, the attempt itself produces more durable learning than passive re-reading."
      ></textarea>

      <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          📁 上传 TXT 文件
          <input type="file" accept=".txt" @change="onFileUpload" style="display:none;" />
        </label>
        <span v-if="fileName" style="font-size:13px;color:var(--success);">已选择: {{ fileName }}</span>
      </div>
    </div>

    <!-- 设置 -->
    <div class="card">
      <h3><span class="icon">⚙️</span> 出题设置</h3>
      <div style="display:flex;gap:24px;flex-wrap:wrap;">
        <div>
          <label style="font-size:14px;font-weight:600;display:block;margin-bottom:6px;">目标级别</label>
          <select v-model="targetLevel" style="width:180px;">
            <option value="CET4">四级 CET-4</option>
            <option value="CET6">六级 CET-6</option>
          </select>
        </div>
        <div>
          <label style="font-size:14px;font-weight:600;display:block;margin-bottom:6px;">题型选择</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <label v-for="t in questionTypes" :key="t.value" style="display:flex;align-items:center;gap:6px;font-size:14px;cursor:pointer;">
              <input type="checkbox" :value="t.value" v-model="selectedTypes" />
              {{ t.label }}
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- 生成按钮 -->
    <div style="text-align:center;">
      <button
        class="btn btn-primary"
        :disabled="!inputText.trim()"
        @click="onGenerate"
        style="font-size:17px;padding:14px 48px;"
      >
        ✨ 生成题目（模拟 AI）
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['confirm'])

const inputText = ref('')
const fileName = ref('')
const targetLevel = ref('CET4')
const selectedTypes = ref(['reading'])

const questionTypes = [
  { value: 'reading', label: '仔细阅读' },
  { value: 'bankedCloze', label: '选词填空' },
  { value: 'matching', label: '长篇匹配' },
  { value: 'translation', label: '段落翻译' }
]

function onFileUpload(e) {
  const file = e.target.files[0]
  if (!file) return
  fileName.value = file.name
  const reader = new FileReader()
  reader.onload = () => {
    inputText.value = reader.result
  }
  reader.readAsText(file)
}

function onGenerate() {
  if (!inputText.value.trim()) return
  emit('confirm', {
    text: inputText.value.trim(),
    level: targetLevel.value,
    types: selectedTypes.value
  })
}
</script>

<template>
  <div class="bg-gray-50 min-h-full">
    <!-- 搜索栏 -->
    <div class="bg-[var(--qcc-blue)] p-4">
      <div class="flex items-center gap-2 bg-white rounded-lg px-3 py-2">
        <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input type="text" v-model="searchQuery" 
               placeholder="搜索公司/老板/品牌"
               @keyup.enter="performSearch"
               class="flex-1 text-sm outline-none">
      </div>
    </div>

    <!-- 公司详情 -->
    <div v-if="selectedCompany" class="p-4 space-y-4">
      <button @click="selectedCompany = null" class="text-xs text-gray-400 hover:text-gray-600">← 返回</button>

      <!-- 基本信息 -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <h2 class="font-bold text-lg">{{ selectedCompany.name }}</h2>
        <div class="mt-3 space-y-2 text-sm">
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">法定代表人</span>
            <span class="text-[var(--qcc-blue)] font-bold">{{ selectedCompany.legalPerson }}</span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">经营状态</span>
            <span :class="selectedCompany.status.includes('异常') ? 'text-red-500' : 'text-green-600'">
              {{ selectedCompany.status }}
            </span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">注册资本</span>
            <span>{{ selectedCompany.registeredCapital }}</span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">实缴资本</span>
            <span :class="selectedCompany.paidCapital === '0万' ? 'text-red-500 font-bold' : ''">
              {{ selectedCompany.paidCapital }}
              <span v-if="selectedCompany.paidCapital === '0万'" class="text-xs ml-1">⚠️ 未实缴！</span>
            </span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">成立日期</span>
            <span>{{ selectedCompany.established }}</span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">注册地址</span>
            <span>{{ selectedCompany.address }}</span>
          </div>
          <div class="flex">
            <span class="text-gray-500 w-20 shrink-0">经营范围</span>
            <span>{{ selectedCompany.scope }}</span>
          </div>
        </div>
      </div>

      <!-- 风险提示 -->
      <div v-if="selectedCompany.riskInfo" 
           class="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700 clue-highlight"
           @click="triggerQccClue">
        {{ selectedCompany.riskInfo }}
      </div>

      <!-- 股东信息 -->
      <div class="bg-white rounded-xl p-4 shadow-sm">
        <h3 class="font-bold text-sm mb-3 flex items-center gap-2">
          <span class="w-1 h-4 bg-[var(--qcc-blue)] rounded-full inline-block"></span>
          股东信息
        </h3>
        <div class="space-y-2">
          <div v-for="sh in selectedCompany.shareholders" :key="sh.name"
               class="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
            <span class="font-bold text-[var(--qcc-blue)]">{{ sh.name }}</span>
            <span>{{ sh.percent }} ({{ sh.amount }})</span>
          </div>
        </div>
      </div>

      <!-- 涉诉信息 -->
      <div v-if="selectedCompany.lawsuits && selectedCompany.lawsuits.length" class="bg-white rounded-xl p-4 shadow-sm">
        <h3 class="font-bold text-sm mb-3 flex items-center gap-2">
          <span class="w-1 h-4 bg-red-500 rounded-full inline-block"></span>
          涉诉信息 ⚠️
        </h3>
        <div v-for="suit in selectedCompany.lawsuits" :key="suit.id"
             class="p-3 border rounded-lg transition-all"
             :class="suit.isClue ? (isClueFound(suit.clueId) ? 'clue-found border-green-200' : 'clue-highlight border-red-200') : 'border-gray-200'"
             @click="suit.isClue && handleClueClick(suit.clueId)">
          <h4 class="font-bold text-sm text-red-700">{{ suit.title }}</h4>
          <div class="text-xs text-gray-500 mt-1">{{ suit.court }} · {{ suit.date }}</div>
          <p class="text-xs text-gray-700 mt-2 leading-relaxed">{{ suit.result }}</p>
        </div>
      </div>
    </div>

    <!-- 搜索结果 / 默认列表 -->
    <div v-else class="p-4 space-y-3">
      <p class="text-xs text-gray-500 mb-2">点击查看详情：</p>
      <div v-for="(company, key) in qichachaData.companies" :key="key"
           @click="selectedCompany = company"
           class="bg-white rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow border border-transparent hover:border-blue-100">
        <div class="flex items-start justify-between">
          <div>
            <h3 class="font-bold text-sm">{{ company.name }}</h3>
            <p class="text-xs text-gray-500 mt-1">法人：{{ company.legalPerson }} | {{ company.established }}</p>
          </div>
          <span class="text-xs px-2 py-0.5 rounded-full"
                :class="company.status.includes('异常') ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'">
            {{ company.status.includes('异常') ? '异常' : '存续' }}
          </span>
        </div>
        <div v-if="company.lawsuits?.length" class="mt-2 text-xs text-red-500">
          ⚠️ {{ company.lawsuits.length }} 条涉诉信息
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { qichachaData } from '../../data/gameData.js'

const game = useGameStore()
const selectedCompany = ref(null)
const searchQuery = ref('')

function performSearch() {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return
  const found = Object.values(qichachaData.companies).find(c =>
    c.name.toLowerCase().includes(q) ||
    c.legalPerson.toLowerCase().includes(q)
  )
  if (found) selectedCompany.value = found
}

function triggerQccClue() {
  // 从当前公司的 lawsuits 中找线索
  if (selectedCompany.value?.lawsuits) {
    selectedCompany.value.lawsuits.forEach(s => {
      if (s.isClue) game.discoverClue(s.clueId)
    })
  }
}

function handleClueClick(clueId) {
  if (clueId) game.discoverClue(clueId)
}

function isClueFound(clueId) {
  return game.discoveredClues.includes(clueId)
}
</script>

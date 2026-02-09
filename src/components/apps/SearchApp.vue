<template>
  <div class="bg-gray-50 min-h-full p-4">
    <!-- 搜索框 -->
    <div class="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-200 
                focus-within:border-[var(--accent)] transition-colors">
      <svg class="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input type="text" v-model="query" ref="searchInput"
             placeholder="输入关键词搜索全网线索……"
             @keyup.enter="doSearch"
             @input="updateSuggestions"
             class="flex-1 text-sm outline-none bg-transparent">
      <button @click="doSearch" class="text-xs px-3 py-1 bg-[var(--accent)] text-white rounded-lg hover:brightness-110">
        搜索
      </button>
    </div>

    <!-- 自动补全建议 -->
    <div v-if="suggestions.length && !results.length" class="mt-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div v-for="s in suggestions" :key="s" 
           @click="query = s; doSearch()"
           class="px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 flex items-center gap-2">
        <svg class="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        {{ s }}
      </div>
    </div>

    <!-- 搜索结果 -->
    <div v-if="hasSearched" class="mt-4">
      <div v-if="results.length === 0" class="text-center py-12">
        <div class="text-4xl mb-3">🔍</div>
        <p class="text-gray-500 text-sm">未找到相关结果</p>
        <p class="text-gray-400 text-xs mt-1">根据相关法律法规，部分搜索结果未予显示</p>
      </div>

      <div v-else class="space-y-3">
        <p class="text-xs text-gray-500">找到 {{ results.length }} 条结果</p>
        <div v-for="result in results" :key="result.url"
             @click="navigateToResult(result)"
             class="bg-white rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow
                    border border-transparent hover:border-[var(--accent)]/30">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs px-2 py-0.5 rounded-full text-white font-bold"
                  :style="{ backgroundColor: appColor(result.app) }">
              {{ appName(result.app) }}
            </span>
            <span v-if="result.matchType === 'exact'" class="text-xs text-green-600">精确匹配</span>
          </div>
          <h3 class="font-bold text-sm text-[var(--qcc-blue)]">{{ result.title }}</h3>
          <p class="text-xs text-gray-400 mt-1">{{ result.url }}</p>
        </div>
      </div>
    </div>

    <!-- 搜索历史 -->
    <div v-if="!hasSearched && game.searchHistory.length" class="mt-6">
      <h3 class="text-xs text-gray-500 mb-2">搜索历史</h3>
      <div class="flex flex-wrap gap-2">
        <span v-for="h in game.searchHistory" :key="h"
              @click="query = h; doSearch()"
              class="text-xs px-3 py-1.5 bg-white rounded-full text-gray-600 cursor-pointer 
                     hover:bg-gray-100 transition-colors border border-gray-100">
          {{ h }}
        </span>
      </div>
    </div>

    <!-- 推荐搜索 -->
    <div v-if="!hasSearched && !game.searchHistory.length" class="mt-6">
      <h3 class="text-xs text-gray-500 mb-3">💡 试试搜索这些关键词</h3>
      <div class="flex flex-wrap gap-2">
        <span v-for="kw in hotKeywords" :key="kw"
              @click="query = kw; doSearch()"
              class="text-xs px-3 py-1.5 bg-white rounded-full text-gray-600 cursor-pointer 
                     hover:bg-[var(--accent)] hover:text-white transition-colors border border-gray-200">
          {{ kw }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { search, getSuggestions } from '../../utils/searchEngine.js'

const game = useGameStore()
const query = ref('')
const results = ref([])
const suggestions = ref([])
const hasSearched = ref(false)
const searchInput = ref(null)

const hotKeywords = ['小软糖', '霸总顾少', '硬核老王', '疯狂宇宙', 'Z神', 'MCN']

const appColors = {
  weibo: '#ff8200',
  redbook: '#ff2442',
  douyin: '#161823',
  qichacha: '#1677ff',
  xianyu: '#00b8a9',
}
const appNames = {
  weibo: '微博',
  redbook: '小红书',
  douyin: '抖音',
  qichacha: '企查查',
  xianyu: '闲鱼',
}

function appColor(app) { return appColors[app] || '#666' }
function appName(app) { return appNames[app] || app }

function doSearch() {
  const q = query.value.trim()
  if (!q) return
  results.value = search(q)
  hasSearched.value = true
  suggestions.value = []
  game.addSearchHistory(q)
}

function updateSuggestions() {
  hasSearched.value = false
  results.value = []
  suggestions.value = getSuggestions(query.value)
}

function navigateToResult(result) {
  game.openApp(result.app)
}

onMounted(() => {
  searchInput.value?.focus()
})
</script>

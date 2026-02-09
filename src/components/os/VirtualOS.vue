<template>
  <div class="flex flex-col h-full bg-[var(--bg-phone)] text-gray-900">
    <!-- 状态栏 -->
    <StatusBar />

    <!-- 主内容区 -->
    <div class="flex-1 overflow-hidden relative">
      <!-- 桌面 / HomeScreen -->
      <HomeScreen v-if="!game.currentApp" />

      <!-- APP内容区 -->
      <div v-else class="h-full flex flex-col">
        <!-- APP Header -->
        <div class="flex items-center gap-3 px-4 py-2.5 bg-white border-b border-gray-100">
          <button @click="handleBack" class="text-gray-500 hover:text-gray-800 transition-colors">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span class="font-bold text-sm">{{ currentAppName }}</span>
        </div>

        <!-- APP 内容 -->
        <div class="flex-1 overflow-y-auto">
          <WeiboApp v-if="game.currentApp === 'weibo'" />
          <RedBookApp v-if="game.currentApp === 'redbook'" />
          <DouyinApp v-if="game.currentApp === 'douyin'" />
          <QiChaChaApp v-if="game.currentApp === 'qichacha'" />
          <XianYuApp v-if="game.currentApp === 'xianyu'" />
          <SearchApp v-if="game.currentApp === 'search'" />
        </div>
      </div>
    </div>

    <!-- 底部 Dock -->
    <Dock />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import StatusBar from './StatusBar.vue'
import HomeScreen from './HomeScreen.vue'
import Dock from './Dock.vue'
import WeiboApp from '../apps/WeiboApp.vue'
import RedBookApp from '../apps/RedBookApp.vue'
import DouyinApp from '../apps/DouyinApp.vue'
import QiChaChaApp from '../apps/QiChaChaApp.vue'
import XianYuApp from '../apps/XianYuApp.vue'
import SearchApp from '../apps/SearchApp.vue'

const game = useGameStore()

const appNames = {
  weibo: '微博',
  redbook: '小红书',
  douyin: '抖音',
  qichacha: '企查查',
  xianyu: '闲鱼',
  search: '全网搜索',
}

const currentAppName = computed(() => appNames[game.currentApp] || '')

function handleBack() {
  if (game.currentPage) {
    game.currentPage = null
  } else {
    game.goHome()
  }
}
</script>

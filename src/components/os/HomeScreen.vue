<template>
  <div class="h-full flex flex-col">
    <!-- 搜索栏 -->
    <div class="px-4 pt-4 pb-2">
      <div @click="game.openApp('search')"
           class="flex items-center gap-2 px-4 py-2.5 bg-gray-100 rounded-xl cursor-pointer 
                  hover:bg-gray-200 transition-colors">
        <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span class="text-sm text-gray-400">搜索线索……</span>
      </div>
    </div>

    <!-- APP图标网格 -->
    <div class="flex-1 px-6 pt-6">
      <div class="grid grid-cols-4 gap-y-6 gap-x-4">
        <AppIcon v-for="app in apps" :key="app.id" 
                 :icon="app.icon" :name="app.name" :color="app.color"
                 @click="game.openApp(app.id)" />
      </div>
    </div>

    <!-- 底部提示 -->
    <div class="px-6 pb-4">
      <p class="text-center text-xs text-gray-400">
        💡 在各个APP中查找线索，然后在左侧推理板上填写真实身份
      </p>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../../store/gameStore.js'
import AppIcon from './AppIcon.vue'

const game = useGameStore()

const apps = [
  { id: 'weibo', name: '微博', icon: '微', color: '#ff8200' },
  { id: 'redbook', name: '小红书', icon: '书', color: '#ff2442' },
  { id: 'douyin', name: '抖音', icon: '抖', color: '#161823' },
  { id: 'qichacha', name: '企查查', icon: '企', color: '#1677ff' },
  { id: 'xianyu', name: '闲鱼', icon: '鱼', color: '#00b8a9' },
  { id: 'search', name: '搜索', icon: '🔍', color: '#8e8e93' },
]
</script>

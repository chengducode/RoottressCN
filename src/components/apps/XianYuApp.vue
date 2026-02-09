<template>
  <div class="bg-gray-50 min-h-full">
    <!-- 头部 -->
    <div class="bg-[#00b8a9] p-3 text-white">
      <h3 class="font-bold text-center">闲鱼 · 二手市场</h3>
    </div>

    <!-- 详情页 -->
    <div v-if="selectedItem" class="p-4 space-y-3">
      <button @click="selectedItem = null" class="text-xs text-gray-400 hover:text-gray-600">← 返回列表</button>

      <!-- 图片 -->
      <div class="w-full py-16 bg-gray-100 rounded-xl text-center text-sm text-gray-400">
        {{ selectedItem.images?.[0] || '📸 商品图片' }}
      </div>

      <!-- 价格 -->
      <div class="flex items-baseline gap-2">
        <span class="text-2xl font-bold text-red-500">{{ selectedItem.price }}</span>
        <span class="text-sm text-gray-400 line-through">{{ selectedItem.originalPrice }}</span>
      </div>

      <!-- 标题描述 -->
      <h2 class="font-bold text-base">{{ selectedItem.title }}</h2>
      <p class="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{{ selectedItem.description }}</p>

      <!-- 卖家信息 -->
      <div class="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100">
        <div class="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-xl">
          {{ selectedItem.avatar }}
        </div>
        <div>
          <span class="font-bold text-sm">{{ selectedItem.seller }}</span>
          <p class="text-xs text-gray-500">📍 {{ selectedItem.location }}</p>
        </div>
      </div>

      <!-- 评论/留言 -->
      <div class="space-y-2 pt-2">
        <h3 class="font-bold text-sm">留言</h3>
        <div v-for="(comment, idx) in selectedItem.comments" :key="idx"
             class="text-xs leading-relaxed p-2.5 rounded-lg transition-all"
             :class="comment.isClue ? (isClueFound(comment.clueId) ? 'clue-found' : 'clue-highlight') : 'bg-gray-100'"
             @click="comment.isClue && handleClueClick(comment.clueId)">
          <span class="font-bold text-gray-700">{{ comment.user }}：</span>
          <span class="text-gray-600">{{ comment.text }}</span>
          <span class="ml-2 text-gray-400">👍{{ comment.likes }}</span>
        </div>
      </div>
    </div>

    <!-- 列表 -->
    <div v-else class="p-3 space-y-3">
      <div v-for="item in xianyuData.listings" :key="item.id"
           @click="selectedItem = item"
           class="flex gap-3 bg-white rounded-xl p-3 shadow-sm cursor-pointer 
                  hover:shadow-md transition-shadow border border-transparent hover:border-teal-100">
        <div class="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
          {{ item.avatar }}
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-sm line-clamp-2">{{ item.title }}</h3>
          <div class="flex items-baseline gap-2 mt-2">
            <span class="text-lg font-bold text-red-500">{{ item.price }}</span>
            <span class="text-xs text-gray-400 line-through">{{ item.originalPrice }}</span>
          </div>
          <div class="flex items-center gap-1 mt-1 text-xs text-gray-500">
            <span>{{ item.seller }}</span>
            <span>·</span>
            <span>{{ item.location }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { xianyuData } from '../../data/gameData.js'

const game = useGameStore()
const selectedItem = ref(null)

function handleClueClick(clueId) {
  if (clueId) game.discoverClue(clueId)
}

function isClueFound(clueId) {
  return game.discoveredClues.includes(clueId)
}
</script>

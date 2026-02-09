<template>
  <div class="bg-[var(--douyin-dark)] min-h-full text-white">
    <!-- 视频详情 -->
    <div v-if="selectedVideo" class="p-4">
      <button @click="selectedVideo = null" class="text-xs text-gray-400 mb-3 hover:text-white">
        ← 返回列表
      </button>

      <!-- 视频占位 -->
      <div class="w-full aspect-[9/16] max-h-[300px] bg-black rounded-xl flex flex-col items-center justify-center mb-4 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
        <span class="text-4xl mb-2">▶️</span>
        <span class="text-xs text-gray-400">{{ selectedVideo.duration }}</span>
        <!-- 模拟弹幕 -->
        <div class="absolute top-4 left-0 right-0 text-xs text-white/60 space-y-1 px-2">
          <p class="animate-pulse">「注意看右侧面部边缘」</p>
        </div>
      </div>

      <!-- 描述 -->
      <div class="space-y-3">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-lg">
            {{ selectedVideo.avatar }}
          </div>
          <span class="font-bold text-sm">@{{ selectedVideo.author }}</span>
        </div>
        
        <h3 class="font-bold">{{ selectedVideo.title }}</h3>
        <p class="text-sm text-gray-300 leading-relaxed whitespace-pre-line bg-gray-900/50 p-3 rounded-lg border border-gray-800">
          📋 视频分析笔记：<br/>{{ selectedVideo.description }}
        </p>

        <!-- 标签 -->
        <div class="flex flex-wrap gap-2">
          <span v-for="tag in selectedVideo.tags" :key="tag" 
                class="text-xs px-2 py-1 bg-gray-800 text-cyan-400 rounded-full">
            #{{ tag }}
          </span>
        </div>

        <!-- 互动 -->
        <div class="flex gap-6 text-xs text-gray-400 pt-2">
          <span>❤️ {{ formatNum(selectedVideo.likes) }}</span>
          <span>💬 {{ selectedVideo.comments?.length || 0 }}</span>
        </div>

        <!-- 评论区 -->
        <div class="pt-3 border-t border-gray-800 space-y-2">
          <h3 class="font-bold text-sm">热门评论</h3>
          <div v-for="(comment, idx) in selectedVideo.comments" :key="idx"
               class="text-xs leading-relaxed p-2.5 rounded-lg transition-all"
               :class="comment.isClue ? (isClueFound(comment.clueId) ? 'clue-found' : 'clue-highlight') : 'bg-gray-900/50'"
               @click="comment.isClue && handleClueClick(comment.clueId)">
            <span class="font-bold text-cyan-400">{{ comment.user }}：</span>
            <span class="text-gray-300">{{ comment.text }}</span>
            <div class="mt-1 text-gray-500">👍 {{ formatNum(comment.likes) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 视频列表 -->
    <div v-else class="p-4 space-y-3">
      <div class="flex items-center gap-2 mb-2">
        <div class="w-1 h-5 bg-cyan-400 rounded-full"></div>
        <h3 class="font-bold">推荐视频</h3>
      </div>

      <div v-for="video in douyinData.videos" :key="video.id"
           @click="selectedVideo = video"
           class="flex gap-3 p-3 bg-gray-900/50 rounded-xl cursor-pointer 
                  hover:bg-gray-800/50 transition-colors border border-gray-800 hover:border-cyan-900">
        <!-- 缩略图 -->
        <div class="w-24 h-16 bg-black rounded-lg flex items-center justify-center flex-shrink-0 text-lg">
          ▶️
        </div>
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm truncate">{{ video.title }}</h4>
          <p class="text-xs text-gray-500 mt-1">@{{ video.author }} · {{ video.duration }}</p>
          <div class="flex gap-3 mt-1 text-xs text-gray-500">
            <span>❤️ {{ formatNum(video.likes) }}</span>
            <span>💬 {{ video.comments?.length || 0 }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { douyinData } from '../../data/gameData.js'

const game = useGameStore()
const selectedVideo = ref(null)

function handleClueClick(clueId) {
  if (clueId) game.discoverClue(clueId)
}

function isClueFound(clueId) {
  return game.discoveredClues.includes(clueId)
}

function formatNum(n) {
  if (!n) return '0'
  if (n >= 10000) return (n / 10000).toFixed(1) + '万'
  return n.toString()
}
</script>

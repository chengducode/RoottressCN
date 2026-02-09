<template>
  <div class="bg-white min-h-full">
    <!-- 顶部标签 -->
    <div class="flex items-center gap-4 px-4 py-2 border-b border-gray-100">
      <span class="text-sm font-bold text-[var(--redbook-red)]">推荐</span>
      <span class="text-sm text-gray-400">关注</span>
    </div>

    <!-- 详情页 -->
    <div v-if="selectedPost" class="p-4">
      <button @click="selectedPost = null" class="text-xs text-gray-400 mb-3 hover:text-gray-600">
        ← 返回列表
      </button>

      <div class="space-y-3">
        <!-- 作者 -->
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-lg">
            {{ selectedPost.avatar }}
          </div>
          <span class="font-bold text-sm">{{ selectedPost.author }}</span>
        </div>

        <!-- 图片 -->
        <div v-if="selectedPost.images" class="space-y-2">
          <div v-for="(img, idx) in selectedPost.images" :key="idx"
               class="w-full py-16 bg-gray-50 rounded-xl text-center text-sm text-gray-400">
            {{ img }}
          </div>
        </div>

        <!-- 标题正文 -->
        <h2 class="font-bold text-lg">{{ selectedPost.title }}</h2>
        <p class="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{{ selectedPost.text }}</p>

        <!-- 标签 -->
        <div class="flex flex-wrap gap-2">
          <span v-for="tag in selectedPost.tags" :key="tag" 
                class="text-xs px-2 py-1 bg-red-50 text-[var(--redbook-red)] rounded-full">
            #{{ tag }}
          </span>
        </div>

        <!-- 互动 -->
        <div class="flex gap-6 text-xs text-gray-400 pt-2">
          <span>❤️ {{ formatNum(selectedPost.likes) }}</span>
          <span>⭐ {{ formatNum(selectedPost.collects) }}</span>
          <span>💬 {{ selectedPost.comments?.length || 0 }}</span>
        </div>

        <!-- 评论区 -->
        <div class="pt-3 border-t border-gray-100 space-y-2">
          <h3 class="font-bold text-sm">评论</h3>
          <div v-for="(comment, idx) in selectedPost.comments" :key="idx"
               class="text-xs leading-relaxed p-2.5 rounded-lg transition-all"
               :class="comment.isClue ? (isClueFound(comment.clueId) ? 'clue-found' : 'clue-highlight') : 'bg-gray-50'"
               @click="comment.isClue && handleClueClick(comment.clueId)">
            <span class="font-bold text-gray-700">{{ comment.user }}：</span>
            <span class="text-gray-600">{{ comment.text }}</span>
            <div class="mt-1 text-gray-400">👍 {{ formatNum(comment.likes) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 瀑布流列表 -->
    <div v-else class="p-3">
      <div class="columns-2 gap-3 space-y-3">
        <div v-for="post in redBookData.posts" :key="post.id"
             @click="selectedPost = post"
             class="break-inside-avoid bg-white rounded-xl overflow-hidden border border-gray-100 
                    shadow-sm cursor-pointer hover:shadow-md transition-shadow">
          <!-- 封面图 -->
          <div class="w-full py-12 bg-gradient-to-br from-red-50 to-pink-50 text-center text-sm text-gray-400">
            {{ post.images?.[0] || '📸' }}
          </div>
          <!-- 内容 -->
          <div class="p-3">
            <h3 class="font-bold text-sm line-clamp-2">{{ post.title }}</h3>
            <div class="flex items-center gap-1.5 mt-2">
              <div class="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center text-xs">
                {{ post.avatar }}
              </div>
              <span class="text-xs text-gray-500">{{ post.author }}</span>
              <span class="ml-auto text-xs text-gray-400">❤️ {{ formatNum(post.likes) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { redBookData } from '../../data/gameData.js'

const game = useGameStore()
const selectedPost = ref(null)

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

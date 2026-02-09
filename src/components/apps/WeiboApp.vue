<template>
  <div class="bg-gray-50 min-h-full">
    <!-- 微博主页：选择账号 -->
    <div v-if="!selectedAccount" class="p-4">
      <div class="flex items-center gap-2 mb-4">
        <div class="w-1 h-5 bg-[var(--weibo-orange)] rounded-full"></div>
        <h3 class="font-bold text-base">微博 · 热门账号</h3>
      </div>
      <div class="space-y-3">
        <div v-for="(account, key) in weiboData.accounts" :key="key"
             @click="selectAccount(key)"
             class="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm cursor-pointer 
                    hover:shadow-md transition-all border border-transparent hover:border-[var(--weibo-orange)]/30">
          <div class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-2xl">
            {{ account.avatar }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-1">
              <span class="font-bold text-sm">{{ account.name }}</span>
              <span v-if="account.verified" class="text-[10px] px-1.5 py-0.5 bg-orange-500 text-white rounded">V</span>
            </div>
            <p class="text-xs text-gray-500 mt-0.5">{{ account.bio }}</p>
          </div>
          <div class="text-xs text-gray-400">{{ account.followers }} 粉丝</div>
        </div>
      </div>
    </div>

    <!-- 微博个人主页 -->
    <div v-else>
      <!-- 个人信息头 -->
      <div class="bg-gradient-to-b from-orange-50 to-white p-4">
        <div class="flex items-start gap-3">
          <div class="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl shadow">
            {{ currentAccount.avatar }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-1.5">
              <span class="font-bold text-base">{{ currentAccount.name }}</span>
              <span v-if="currentAccount.verified" class="text-[10px] px-1.5 py-0.5 bg-orange-500 text-white rounded">V</span>
            </div>
            <p class="text-xs text-gray-500 mt-0.5">{{ currentAccount.verifyText }}</p>
            <p class="text-xs text-gray-600 mt-2">{{ currentAccount.bio }}</p>
            <div class="flex gap-4 mt-2 text-xs text-gray-500">
              <span>关注 <b class="text-gray-700">{{ currentAccount.following }}</b></span>
              <span>粉丝 <b class="text-gray-700">{{ currentAccount.followers }}</b></span>
            </div>
            <!-- IP属地 -->
            <div class="mt-1.5 text-[11px]"
                 :class="currentAccount.ipLocation === '河南' && currentAccount.id === 'hardcore_wang' 
                          ? 'text-red-500 font-bold' : 'text-gray-400'">
              📍 IP属地：{{ currentAccount.ipLocation }}
              <span v-if="currentAccount.ipLocation === '河南' && currentAccount.id === 'hardcore_wang'"
                    class="ml-1 text-red-400">⚠️ 与声称的"洛杉矶"不符！</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 微博列表 -->
      <div class="space-y-2 p-3">
        <div v-for="post in currentAccount.posts" :key="post.id"
             class="bg-white rounded-xl p-4 shadow-sm"
             :class="post.isDeleted ? 'border border-dashed border-red-300 bg-red-50/30' : ''">
          <!-- 删除提示 -->
          <div v-if="post.isDeleted" class="text-xs text-red-500 mb-2 flex items-center gap-1">
            ⚠️ 已删除微博（缓存快照）
          </div>

          <!-- 正文 -->
          <p class="text-sm leading-relaxed whitespace-pre-line"
             :class="post.isDeleted ? 'text-red-800 italic' : 'text-gray-800'">
            {{ post.text }}
          </p>

          <!-- 图片占位 -->
          <div v-if="post.images && post.images.length" class="mt-3">
            <div v-for="(img, idx) in post.images" :key="idx"
                 class="inline-block px-3 py-8 bg-gray-100 rounded-lg text-xs text-gray-400 text-center mr-2">
              {{ img }}
            </div>
          </div>

          <!-- 互动数据 -->
          <div class="flex gap-6 mt-3 text-xs text-gray-400">
            <span>💬 {{ post.comments?.length || 0 }}</span>
            <span>🔄 {{ formatNum(post.reposts) }}</span>
            <span>❤️ {{ formatNum(post.likes) }}</span>
          </div>

          <!-- 评论区 -->
          <div v-if="post.comments && post.comments.length" class="mt-3 pt-3 border-t border-gray-100 space-y-2">
            <div v-for="(comment, cIdx) in post.comments" :key="cIdx"
                 class="text-xs leading-relaxed p-2 rounded-lg transition-all"
                 :class="comment.isClue ? (isClueFound(comment.clueId) ? 'clue-found' : 'clue-highlight') : ''"
                 @click="comment.isClue && handleClueClick(comment.clueId)">
              <span class="font-bold text-gray-700">{{ comment.user }}：</span>
              <span class="text-gray-600">{{ comment.text }}</span>
              <span class="ml-2 text-gray-400">👍{{ comment.likes }}</span>
            </div>
          </div>

          <!-- 帖子本身是线索 -->
          <div v-if="post.isClue && !post.isDeleted" class="mt-2">
            <button @click="handleClueClick(post.clueId)"
                    class="text-xs text-[var(--accent)] hover:underline"
                    v-if="!isClueFound(post.clueId)">
              🔍 这条微博似乎包含重要线索……
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import { weiboData } from '../../data/gameData.js'

const game = useGameStore()
const selectedAccountKey = ref(null)

const selectedAccount = computed(() => selectedAccountKey.value)
const currentAccount = computed(() => weiboData.accounts[selectedAccountKey.value])

function selectAccount(key) {
  selectedAccountKey.value = key
}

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

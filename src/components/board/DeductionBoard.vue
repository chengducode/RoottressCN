<template>
  <div class="flex flex-col h-full bg-[var(--bg-board)]">
    <!-- 顶栏 -->
    <div class="flex items-center justify-between px-5 py-3 border-b border-[#1c1c2e] bg-[#0d0d14]">
      <div>
        <h2 class="text-lg font-bold tracking-wide">📊 MCN 架构图谱</h2>
        <p class="text-xs text-[var(--text-secondary)] mt-1">找出每个账号背后的真实身份</p>
      </div>
      <div class="flex items-center gap-4">
        <div class="text-sm">
          <span class="text-[var(--text-secondary)]">进度：</span>
          <span :class="game.progress === 100 ? 'text-[var(--node-solved)]' : 'text-[var(--accent)]'" class="font-bold">
            {{ game.progress }}%
          </span>
        </div>
        <div class="w-32 h-2 bg-[#1c1c2e] rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500"
               :class="game.progress === 100 ? 'bg-[var(--node-solved)]' : 'bg-[var(--accent)]'"
               :style="{ width: game.progress + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- 树状图区域 -->
    <div class="flex-1 overflow-auto p-6" ref="boardArea">
      <!-- Z神 根节点 -->
      <div class="flex flex-col items-center">
        <TreeNode :node="rootNode" />
        
        <!-- 连线 -->
        <div class="w-[1px] h-8 bg-[#2c2c3a]"></div>

        <!-- 账号层 -->
        <div class="flex gap-8 items-start">
          <div v-for="account in accountNodes" :key="account.id" class="flex flex-col items-center">
            <TreeNode :node="account" />
            <!-- 子节点连线 -->
            <div class="w-[1px] h-6 bg-[#2c2c3a]" v-if="getChildren(account.id).length"></div>
            <!-- 人物节点 -->
            <div class="flex flex-col gap-4 items-center">
              <div v-for="child in getChildren(account.id)" :key="child.id" class="flex flex-col items-center">
                <TreeNode :node="child" />
                <div class="w-[1px] h-4 bg-[#2c2c3a]" v-if="child !== getChildren(account.id).at(-1)"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部线索面板 -->
    <div class="border-t border-[#1c1c2e] bg-[#0d0d14] px-5 py-3">
      <div class="flex items-center gap-2 mb-2">
        <span class="text-sm font-bold">🔍 已发现的线索</span>
        <span class="text-xs text-[var(--text-secondary)]">({{ game.discoveredClues.length }}/{{ totalClues }})</span>
      </div>
      <div class="flex gap-2 overflow-x-auto pb-2" v-if="game.discoveredClues.length > 0">
        <div v-for="clueId in game.discoveredClues" :key="clueId"
             class="flex-shrink-0 px-3 py-1.5 bg-[#1a1a2a] border border-[#2c2c3a] rounded-lg text-xs
                    hover:border-[var(--accent)] transition-colors cursor-pointer"
             :title="game.clues[clueId]?.description">
          {{ game.clues[clueId]?.title }}
        </div>
      </div>
      <p v-else class="text-xs text-[var(--text-secondary)]">
        在右侧的社交媒体中寻找线索吧……点击可疑的评论和内容来揭示真相。
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '../../store/gameStore.js'
import TreeNode from './TreeNode.vue'

const game = useGameStore()

const rootNode = computed(() => game.nodes.find(n => n.id === 'root_z'))
const accountNodes = computed(() => game.nodes.filter(n => n.type === 'account' && n.isRevealed))

const totalClues = computed(() => Object.keys(game.clues).length)

function getChildren(parentId) {
  return game.nodes.filter(n => n.parentId === parentId && n.isRevealed)
}
</script>

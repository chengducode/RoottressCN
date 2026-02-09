<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black">
    <!-- 扫描线效果 -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
      <div class="w-full h-[2px] bg-green-500 absolute" 
           style="animation: scanline 3s linear infinite;"></div>
    </div>

    <div class="max-w-2xl w-full px-8 text-center" v-if="phase === 0">
      <div class="text-6xl mb-6">📡</div>
      <h1 class="text-4xl font-bold mb-4 tracking-wider" style="font-family: monospace;">
        热搜预定
      </h1>
      <p class="text-[var(--text-secondary)] text-sm mb-2 tracking-widest">
        TRENDING: THE SHIP OF THESEUS
      </p>
      <div class="w-16 h-[1px] bg-[var(--accent)] mx-auto my-8"></div>
      <p class="text-[var(--text-secondary)] leading-relaxed mb-8">
        塌房模拟器 v0.1
      </p>
      <button @click="phase = 1"
              class="px-8 py-3 border border-[var(--accent)] text-[var(--accent)] 
                     hover:bg-[var(--accent)] hover:text-white transition-all duration-300
                     tracking-widest text-sm">
        > 接入万神殿 _
      </button>
    </div>

    <div class="max-w-2xl w-full px-8" v-if="phase === 1">
      <div class="border border-[#222] rounded-lg p-8 bg-[#0d0d12]">
        <div class="flex items-center gap-2 mb-6">
          <div class="w-3 h-3 rounded-full bg-red-500"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div class="w-3 h-3 rounded-full bg-green-500"></div>
          <span class="ml-4 text-xs text-[var(--text-secondary)] font-mono">
            PANTHEON_TERMINAL v3.7.2
          </span>
        </div>
        
        <div class="font-mono text-sm leading-relaxed text-left space-y-3">
          <p class="text-green-400">> 正在验证清算师身份……<span class="text-green-300"> [已通过]</span></p>
          <p class="text-green-400">> 正在加载万神殿数据库……<span class="text-green-300"> [5个S级账号]</span></p>
          <p class="text-[var(--text-secondary)]">---</p>
          <p class="text-[var(--text-primary)]">
            📋 任务简报：
          </p>
          <p class="text-[var(--text-secondary)] pl-4">
            国内最大MCN机构 <span class="text-[var(--accent)]">"疯狂宇宙"</span> 创始人 
            <span class="text-[var(--accent)]">Z神（张大猫）</span> 已失联72小时。
          </p>
          <p class="text-[var(--text-secondary)] pl-4">
            资方要求对旗下所有S级账号进行 <span class="text-yellow-400">资产完整性核验</span>。
          </p>
          <p class="text-[var(--text-secondary)] pl-4">
            你的工作：通过公开的社交媒体数据，找出每个账号背后 <span class="text-[var(--accent)]">真实的人</span>。
          </p>
          <p class="text-[var(--text-secondary)]">---</p>
          <p class="text-yellow-400">
            ⚠️ 警告：你看到的一切都可能是精心编排的谎言。
          </p>
        </div>

        <button @click="startGame"
                class="mt-8 w-full py-3 bg-[var(--accent)] text-white font-bold 
                       hover:brightness-110 transition-all tracking-wider">
          开始清算
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGameStore } from '../store/gameStore.js'

const game = useGameStore()
const phase = ref(0)

function startGame() {
  game.closeIntro()
}
</script>

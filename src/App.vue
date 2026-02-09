<template>
  <!-- 游戏介绍弹窗 -->
  <IntroScreen v-if="game.showIntro" />

  <!-- 主游戏界面 -->
  <div v-else class="flex h-screen w-screen overflow-hidden">
    <!-- 左侧：推理板 -->
    <div class="w-[55%] h-full relative flex flex-col border-r border-[#1c1c2e]">
      <DeductionBoard />
    </div>

    <!-- 右侧：虚拟手机 OS -->
    <div class="w-[45%] h-full relative flex flex-col bg-[var(--bg-phone)]">
      <VirtualOS />
    </div>

    <!-- 通知浮层 -->
    <NotificationLayer />

    <!-- 结局演出 -->
    <EndingScreen v-if="game.gamePhase !== 'playing'" />
  </div>
</template>

<script setup>
import { useGameStore } from './store/gameStore.js'
import DeductionBoard from './components/board/DeductionBoard.vue'
import VirtualOS from './components/os/VirtualOS.vue'
import NotificationLayer from './components/os/NotificationLayer.vue'
import IntroScreen from './components/IntroScreen.vue'
import EndingScreen from './components/EndingScreen.vue'

const game = useGameStore()
</script>

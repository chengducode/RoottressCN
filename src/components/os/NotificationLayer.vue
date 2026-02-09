<template>
  <div class="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
    <TransitionGroup name="notification">
      <div v-for="n in game.notifications" :key="n.id"
           class="px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md border text-sm"
           :class="notificationClass(n.type)">
        <div class="font-bold mb-0.5">{{ n.title }}</div>
        <div class="text-xs opacity-80">{{ n.message }}</div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { useGameStore } from '../../store/gameStore.js'

const game = useGameStore()

function notificationClass(type) {
  switch (type) {
    case 'clue': return 'bg-[#1a1a2e]/95 border-[var(--accent)] text-white'
    case 'unlock': return 'bg-[#1a1a2e]/95 border-yellow-500 text-white'
    case 'success': return 'bg-[#0f1f14]/95 border-[var(--node-solved)] text-white'
    default: return 'bg-white/95 border-gray-200 text-gray-900'
  }
}
</script>

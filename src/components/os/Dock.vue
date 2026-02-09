<template>
  <div class="flex justify-center items-center py-2 bg-white border-t border-gray-100">
    <div @click="game.goHome()" 
         class="w-24 h-1.5 bg-gray-900 rounded-full cursor-pointer hover:bg-gray-600 transition-colors">
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../../store/gameStore.js'
const game = useGameStore()
</script>

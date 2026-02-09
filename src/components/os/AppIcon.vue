<template>
  <div class="flex flex-col items-center cursor-pointer group" @click="$emit('click')">
    <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold
                shadow-lg transform group-hover:scale-105 group-active:scale-95 transition-all duration-150"
         :style="{ backgroundColor: color }">
      {{ icon }}
    </div>
    <span class="mt-1.5 text-xs text-gray-600">{{ name }}</span>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, required: true },
  name: { type: String, required: true },
  color: { type: String, default: '#333' },
})

defineEmits(['click'])
</script>

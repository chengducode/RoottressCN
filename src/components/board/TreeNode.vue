<template>
  <div class="tree-node group" :class="nodeClass" @click="handleClick">
    <!-- 头像 -->
    <div class="text-2xl mb-1">{{ node.avatar }}</div>

    <!-- 标签 -->
    <div class="text-xs font-bold mb-1 text-center leading-tight"
         :class="isSolved ? 'text-[var(--node-solved)]' : 'text-[var(--text-primary)]'">
      {{ isSolved ? solvedName : node.label }}
    </div>

    <!-- 副标题 -->
    <div class="text-[10px] text-[var(--text-secondary)] text-center leading-tight">
      {{ node.subtitle }}
    </div>

    <!-- 输入框（仅person/root类型且已解锁且未解决时显示） -->
    <div v-if="showInput" class="mt-2 w-full">
      <input
        type="text"
        v-model="inputValue"
        @keyup.enter="submitAnswer"
        :placeholder="node.hint || '输入真实姓名'"
        class="w-full px-2 py-1 text-xs bg-[#0a0a12] border rounded text-center text-white
               focus:outline-none focus:border-[var(--accent)] transition-colors"
        :class="inputState === 'wrong' ? 'border-red-500' : 'border-[#333]'"
      />
      <p v-if="inputState === 'wrong'" class="text-[10px] text-red-400 mt-1 text-center">
        身份不匹配
      </p>
    </div>

    <!-- 已解决标记 -->
    <div v-if="isSolved" class="absolute -top-1 -right-1 w-5 h-5 bg-[var(--node-solved)] 
                                 rounded-full flex items-center justify-center text-white text-xs">
      ✓
    </div>

    <!-- 锁定标记 -->
    <div v-if="isLocked" class="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
      <span class="text-lg">🔒</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useGameStore } from '../../store/gameStore.js'

const props = defineProps({
  node: { type: Object, required: true },
})

const game = useGameStore()
const inputValue = ref('')
const inputState = ref('idle') // 'idle' | 'wrong'

const isSolved = computed(() => game.solvedNodes.includes(props.node.id))
const solvedName = computed(() => game.playerAnswers[props.node.id] || props.node.correctName[0])

const isLocked = computed(() =>
  !props.node.isRevealed && (props.node.type === 'person' || props.node.type === 'root')
)

const showInput = computed(() =>
  props.node.isRevealed &&
  !isSolved.value &&
  (props.node.type === 'person' || props.node.type === 'root')
)

const nodeClass = computed(() => {
  const base = 'relative w-[140px] min-h-[100px] p-3 rounded-xl border transition-all duration-300 flex flex-col items-center'
  if (isSolved.value) return `${base} border-[var(--node-solved)] bg-[#0f1f14] shadow-[0_0_15px_rgba(48,209,88,0.2)]`
  if (props.node.type === 'account') return `${base} border-[#2c2c3a] bg-[#14141f] hover:border-[var(--accent)]`
  if (props.node.type === 'root') return `${base} border-[var(--accent)] bg-[#1a0f14] shadow-[0_0_20px_var(--accent-glow)]`
  return `${base} border-[#2c2c3a] bg-[#111118] hover:border-[var(--node-active)]`
})

function handleClick() {
  // 可以触发查看详情之类的
}

function submitAnswer() {
  if (!inputValue.value.trim()) return
  const correct = game.submitAnswer(props.node.id, inputValue.value)
  if (!correct) {
    inputState.value = 'wrong'
    setTimeout(() => { inputState.value = 'idle' }, 2000)
  }
}
</script>

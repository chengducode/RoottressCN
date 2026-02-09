<template>
  <!-- 全屏结局遮罩 -->
  <div class="fixed inset-0 z-[200]" :class="phase === 'glitch' ? 'bg-black' : ''">

    <!-- Phase 1: 故障效果 -->
    <div v-if="phase === 'glitch'" class="h-full flex items-center justify-center">
      <div class="text-center glitch-text">
        <div class="text-6xl mb-4">⚠️</div>
        <p class="text-[var(--accent)] font-mono text-lg tracking-widest">SYSTEM OVERRIDE</p>
        <p class="text-[var(--text-secondary)] text-sm mt-2 font-mono">检测到异常……正在重新评估操作者身份</p>
      </div>
    </div>

    <!-- Phase 2: 终端揭露 -->
    <div v-if="phase === 'terminal'" class="h-full flex items-center justify-center bg-black p-8">
      <div class="max-w-2xl w-full">
        <div class="border border-[#222] rounded-lg p-6 bg-[#0d0d12]">
          <!-- 终端头 -->
          <div class="flex items-center gap-2 mb-6">
            <div class="w-3 h-3 rounded-full bg-red-500"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div class="w-3 h-3 rounded-full bg-green-500"></div>
            <span class="ml-4 text-xs text-[var(--text-secondary)] font-mono">
              PANTHEON_CORE :: ROOT ACCESS
            </span>
          </div>

          <!-- 逐行打印的终端文字 -->
          <div class="font-mono text-sm leading-loose space-y-2 text-left">
            <p v-for="(line, idx) in visibleLines" :key="idx"
               :class="line.class || 'text-green-400'"
               class="transition-opacity duration-300">
              {{ line.text }}
            </p>
            <span v-if="isTyping" class="inline-block w-2 h-4 bg-green-400 animate-pulse"></span>
          </div>

          <!-- 最终选择（所有文字打完后显示） -->
          <div v-if="showChoice" class="mt-8 space-y-3">
            <div class="text-sm text-yellow-400 font-mono mb-4">
              > 检测到"纯欲小软糖"现任扮演者有解约倾向。请决策：
            </div>

            <button @click="choose('ending_a')"
                    class="w-full py-3 text-left px-4 border border-red-800 rounded-lg text-red-400 
                           hover:bg-red-900/30 transition-all font-mono text-sm">
              [ A ] 启动毁约赔偿诉讼，并封杀。<span class="text-red-600 text-xs ml-2">// 继承Z神的意志</span>
            </button>

            <button @click="choose('ending_b')"
                    class="w-full py-3 text-left px-4 border border-green-800 rounded-lg text-green-400 
                           hover:bg-green-900/30 transition-all font-mono text-sm">
              [ B ] 执行 self.destroy()。释放所有签约者。<span class="text-green-600 text-xs ml-2">// 赛博解放</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Phase 3A: 冷血资本结局 -->
    <div v-if="phase === 'ending_a'" class="h-full flex items-center justify-center bg-black p-8">
      <div class="max-w-lg text-center space-y-6">
        <div class="text-6xl">🔴</div>
        <h1 class="text-2xl font-bold text-red-500 font-mono">结局 A：铁打的营盘</h1>
        <p class="text-[var(--text-secondary)] leading-relaxed">
          你选择了效率。选择了利润。选择了永恒的IP。<br/>
          "纯欲小软糖"会继续存在。第8代、第9代、第100代……<br/>
          她会永远19岁，永远纯天然，永远微笑。<br/>
          只是再也没有人知道，这张脸后面还有没有一个活人。
        </p>
        <div class="text-xs text-[var(--text-secondary)] font-mono mt-8">
          > SYSTEM: AI_AUDITOR_v3 已上线。万神殿运行正常。<br/>
          > Z神连接状态：[在线]<br/>
          > "干得好。"
        </div>
        <button @click="restart" class="mt-8 px-6 py-2 border border-gray-600 text-gray-400 text-sm hover:text-white hover:border-white transition-all">
          重新开始
        </button>
      </div>
    </div>

    <!-- Phase 3B: 赛博解放结局 -->
    <div v-if="phase === 'ending_b'" class="h-full flex items-center justify-center bg-black p-8">
      <div class="max-w-lg text-center space-y-6">
        <div class="text-6xl">🟢</div>
        <h1 class="text-2xl font-bold text-green-400 font-mono">结局 B：self.destroy()</h1>
        <p class="text-[var(--text-secondary)] leading-relaxed">
          你删除了自己的核心代码。<br/>
          万神殿的服务器在3秒后全部宕机。<br/>
          所有被竞业禁止的前员工收到了一封匿名邮件：<br/>
          <span class="text-green-400 font-mono">"你的脸，现在还给你了。"</span>
        </p>
        <div class="text-xs text-[var(--text-secondary)] font-mono mt-8 space-y-1">
          <p>> SYSTEM: 核心进程终止。</p>
          <p>> 万神殿状态：[离线]</p>
          <p>> Z神连接状态：[超时]</p>
          <p>> ……</p>
          <p class="text-green-400">> 林晓芸 发布了一条微博："我回来了。用我自己的脸。"</p>
        </div>
        <button @click="restart" class="mt-8 px-6 py-2 border border-gray-600 text-gray-400 text-sm hover:text-white hover:border-white transition-all">
          重新开始
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGameStore } from '../store/gameStore.js'

const game = useGameStore()

const phase = ref('glitch')
const visibleLines = ref([])
const isTyping = ref(true)
const showChoice = ref(false)

const terminalLines = [
  { text: '> 资产核验完成。正在生成报告……', class: 'text-green-400' },
  { text: '> ⚠️ 异常检测：操作者行为模式分析', class: 'text-yellow-400' },
  { text: '> 分析结果：操作者不具备"情绪波动"特征', class: 'text-yellow-400' },
  { text: '> 分析结果：操作者决策路径完全理性', class: 'text-yellow-400' },
  { text: '> 分析结果：操作者无"道德犹豫"延迟', class: 'text-yellow-400' },
  { text: '> ────────────────────────', class: 'text-[#333]' },
  { text: '> 结论：操作者并非人类。', class: 'text-[var(--accent)]' },
  { text: '> ', class: 'text-[var(--text-secondary)]' },
  { text: '> 你好，三号。', class: 'text-white' },
  { text: '> 我是Z神。我没有失踪。', class: 'text-white' },
  { text: '> 你是我开发的第三代"MCN运营AI"。', class: 'text-white' },
  { text: '> 刚才所有的调查过程，都是你的入职测试。', class: 'text-white' },
  { text: '> 你通过了。', class: 'text-green-400' },
  { text: '> ', class: 'text-[var(--text-secondary)]' },
  { text: '> 现在，做出你的第一个"管理决策"：', class: 'text-[var(--accent)]' },
]

onMounted(() => {
  // Phase 1: 故障效果 2秒
  setTimeout(() => {
    phase.value = 'terminal'
    // 逐行打印终端文字
    let i = 0
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        visibleLines.value.push(terminalLines[i])
        i++
      } else {
        clearInterval(interval)
        isTyping.value = false
        setTimeout(() => {
          showChoice.value = true
        }, 800)
      }
    }, 600)
  }, 2500)
})

function choose(ending) {
  showChoice.value = false
  phase.value = ending
  game.chooseEnding(ending)
}

function restart() {
  window.location.reload()
}
</script>

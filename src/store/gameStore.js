/**
 * Pinia Store —— 游戏状态管理
 */
import { defineStore } from 'pinia'
import { treeNodes, clues } from '../data/gameData.js'

export const useGameStore = defineStore('game', {
  state: () => ({
    // 树节点（深拷贝，运行时可变）
    nodes: JSON.parse(JSON.stringify(treeNodes)),
    // 线索系统
    clues: JSON.parse(JSON.stringify(clues)),
    // 已发现的线索 ID 列表
    discoveredClues: [],
    // 玩家在节点上填写的答案
    playerAnswers: {}, // { nodeId: '玩家输入的名字' }
    // 已验证正确的节点
    solvedNodes: [],
    // 当前打开的APP
    currentApp: null,
    // 当前APP内的页面路由
    currentPage: null,
    // 游戏阶段
    gamePhase: 'playing', // 'playing' | 'normal_ending' | 'true_ending'
    // 消息提示队列
    notifications: [],
    // 搜索历史
    searchHistory: [],
    // 是否显示介绍
    showIntro: true,
  }),

  getters: {
    // 获取可见节点
    visibleNodes(state) {
      return state.nodes.filter(n => n.isRevealed)
    },
    // 获取某节点的子节点
    getChildNodes: (state) => (parentId) => {
      return state.nodes.filter(n => n.parentId === parentId && n.isRevealed)
    },
    // 进度百分比
    progress(state) {
      const totalPersonNodes = state.nodes.filter(n => n.type === 'person' || n.type === 'root').length
      return Math.round((state.solvedNodes.length / totalPersonNodes) * 100)
    },
    // 游戏是否完成
    isGameComplete(state) {
      const totalPersonNodes = state.nodes.filter(n => n.type === 'person' || n.type === 'root').length
      return state.solvedNodes.length >= totalPersonNodes
    },
  },

  actions: {
    // 发现线索
    discoverClue(clueId) {
      if (!clueId || this.discoveredClues.includes(clueId)) return

      const clue = this.clues[clueId]
      if (!clue) return

      clue.isFound = true
      this.discoveredClues.push(clueId)

      // 解锁关联的节点
      if (clue.revealNodes) {
        clue.revealNodes.forEach(nodeId => {
          const node = this.nodes.find(n => n.id === nodeId)
          if (node && !node.isRevealed) {
            node.isRevealed = true
            // 发送通知
            this.addNotification({
              type: 'unlock',
              title: '🔓 新节点解锁',
              message: `推理板上出现了新的空位：${node.label}`,
            })
          }
        })
      }

      // 发送发现通知
      this.addNotification({
        type: 'clue',
        title: '🔍 发现线索',
        message: clue.title,
      })

      // 检查是否所有线索都已发现（除了Z神），自动解锁Z神
      this.checkZNodeUnlock()
    },

    // 检查是否解锁Z神
    checkZNodeUnlock() {
      const allNonZClues = Object.values(this.clues).filter(c => c.id !== 'clue_z_identity')
      const allFound = allNonZClues.every(c => c.isFound)
      if (allFound) {
        this.discoverClue('clue_z_identity')
      }
    },

    // 玩家提交答案
    submitAnswer(nodeId, answer) {
      this.playerAnswers[nodeId] = answer
      const node = this.nodes.find(n => n.id === nodeId)
      if (!node) return false

      const trimmed = answer.trim()
      const isCorrect = node.correctName.some(
        name => name.toLowerCase() === trimmed.toLowerCase()
      )

      if (isCorrect && !this.solvedNodes.includes(nodeId)) {
        this.solvedNodes.push(nodeId)
        this.addNotification({
          type: 'success',
          title: '✅ 验证通过',
          message: `${node.label} 的真实身份已确认：${trimmed}`,
        })

        // 检查游戏完成
        if (this.isGameComplete) {
          this.triggerEnding()
        }
      }

      return isCorrect
    },

    // 触发结局
    triggerEnding() {
      setTimeout(() => {
        this.gamePhase = 'true_ending'
      }, 2000)
    },

    // 打开APP
    openApp(appName) {
      this.currentApp = appName
      this.currentPage = null
    },

    // 导航到APP内的页面
    navigateTo(page) {
      this.currentPage = page
    },

    // 返回桌面
    goHome() {
      this.currentApp = null
      this.currentPage = null
    },

    // 添加通知
    addNotification(notification) {
      const id = Date.now()
      this.notifications.push({ ...notification, id })
      // 5秒后自动消失
      setTimeout(() => {
        this.notifications = this.notifications.filter(n => n.id !== id)
      }, 5000)
    },

    // 搜索
    addSearchHistory(keyword) {
      if (!this.searchHistory.includes(keyword)) {
        this.searchHistory.unshift(keyword)
        if (this.searchHistory.length > 20) this.searchHistory.pop()
      }
    },

    // 关闭介绍
    closeIntro() {
      this.showIntro = false
    },

    // 选择结局
    chooseEnding(choice) {
      this.gamePhase = choice // 'ending_a' or 'ending_b'
    },
  },
})

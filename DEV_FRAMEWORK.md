# 开发框架文档：热搜预定 (DEV_FRAMEWORK.md)

## 1. 技术栈 (Tech Stack)

为了实现“伪操作系统”和“网页内的网页”效果，推荐使用轻量级前端技术。

*   **核心框架：** Vue 3 或 React (推荐 Vue 3，组件化开发 OS 窗口更直观)
*   **状态管理：** Pinia / Redux (管理全局线索状态、解锁进度)
*   **构建工具：** Vite
*   **样式库：** Tailwind CSS (快速构建 UI) + 自定义 CSS (模拟特定 APP 风格)
*   **图形库：** D3.js 或 Vue-Flow (用于绘制左侧的“人物关系树”和连线交互)

---

## 2. 系统架构 (System Architecture)

游戏界面分为两个独立的上下文，通过 **Event Bus** 通信。

### A. 左屏：推理引擎 (Deduction Engine)
*   **Canvas 层：** 绘制节点（Node）和连线（Edge）。
*   **交互层：** 支持拖拽节点、点击节点输入名字、右键断开连线。
*   **验证逻辑：**
    *   每个节点有一个 `correctValue` (正确答案)。
    *   当玩家输入名字时，进行模糊匹配。
    *   `checkWinCondition()`: 实时检测树的完成度。

### B. 右屏：虚拟 OS (Virtual OS)
*   **Window Manager (窗口管理器)：**
    *   管理 `AppWindow` 组件的堆叠顺序 (z-index)、最小化、关闭。
    *   支持多任务切换。
*   **Browser Simulator (浏览器模拟器)：**
    *   核心组件。不真的跳转互联网，而是拦截 URL。
    *   **路由表 (Fake Router)：**
        *   `weibo.com/u/123456` -> 渲染 `WeiboProfile.vue` 组件，传入数据 ID 123456。
        *   `xiaohongshu.com/explore/789` -> 渲染 `RedBookPost.vue`。
    *   **搜索算法 (Fake Search)：**
        *   建立一个 `Keywords` 索引库。
        *   输入 "小软糖" -> 返回相关联的 3 个页面链接。
        *   输入 "林晓芸" -> 如果玩家还没解锁到这一步，显示“搜索无结果”或“根据相关法律法规不予显示”。

---

## 3. 数据结构设计 (Data Schema)

所有的游戏内容（线索、网页、人物）都存储在 JSON 配置文件中，方便策划（你）修改剧情。

### 3.1 节点数据 (Nodes)
```json
{
  "nodes": [
    {
      "id": "node_a1",
      "parentId": "root_z",
      "type": "person",
      "label": "???", // 初始显示
      "correctName": ["林晓芸", "Lin Xiaoyun"],
      "isUnlocked": false, // 是否已在树上显示
      "clueNeeded": "clue_contract_2018" // 解锁该节点需要发现的线索ID
    }
  ]
}
```

### 3.2 网页/线索数据 (Pages/Clues)
```json
{
  "pages": [
    {
      "url": "weibo.com/u/xiaoruangtang",
      "app": "weibo",
      "title": "纯欲小软糖的微博",
      "content": {
        "posts": [
          {
            "id": "post_001",
            "date": "2023-10-01",
            "text": "今天天气真好~ [图片]",
            "comments": [
              { "user": "黑粉888", "text": "怎么感觉长得和去年不一样了？" } // 线索
            ]
          }
        ]
      }
    }
  ],
  "searchIndex": {
    "小软糖": ["weibo.com/u/xiaoruangtang", "douyin.com/v/123"],
    "整容": ["tieba.com/p/88888"]
  }
}
```

---

## 4. 核心功能模块开发 (Feature Roadmap)

### Phase 1: 基础交互 (MVP)
1.  **OS 布局：** 实现左侧画布 + 右侧手机框架。
2.  **APP 切换：** 点击图标切换右侧内容区域。
3.  **伪搜索：** 实现一个输入框，输入特定关键词能跳转到静态页面。
4.  **树状图：** 简单的 HTML 节点，支持 `input` 输入名字，回车验证对错（变绿/变红）。

### Phase 2: 内容填充与线索链
1.  **APP 皮肤：**
    *   *Weibo 组件：* 模仿微博 UI，支持长文、九宫格图片、评论区。
    *   *RedBook 组件：* 瀑布流布局，图片轮播，标签。
    *   *Video 组件：* 简单的 HTML5 视频播放器，带弹幕层。
2.  **线索系统：**
    *   当玩家在网页中点击某个“关键词”或“图片”时，触发 `Discovery` 事件。
    *   左侧树状图自动解锁新的空白分支（例如：发现小软糖有前任，树上多出一个“前男友”空位）。

### Phase 3: 高级玩法 (Polish)
1.  **图片分析模式：**
    *   点击图片进入“查看大图”。
    *   提供“滤镜还原”或“放大镜”工具，查看角落的细节（如机票上的名字）。
2.  **聊天记录解密：**
    *   模拟微信/聊天界面。
    *   需要玩家根据上下文推断聊天对象的身份。
3.  **结局演出：**
    *   Meta 元素，打破第四面墙的 UI 故障效果。

---

## 5. 目录结构规范

```text
/src
  /assets          # 图片、图标、模拟视频
  /components
    /os            # 操作系统组件 (StatusBar, Dock, Window)
    /apps          # 伪APP组件 (WeiboApp, RedBookApp, Browser)
    /board         # 推理板组件 (Node, Edge, Graph)
  /data            # 剧本 JSON 文件 (db.json)
  /store           # 游戏状态管理 (useGameStore.js)
  /utils           # 工具函数 (searchAlgorithm.js)
  App.vue
  main.js
```

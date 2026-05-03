# 风格 A：深色极简博客 — Figma 设计规范

> 参考: Linear Blog / PostHog / DeskFolio
> 关键词: 深色背景、高对比度、微动画、专注内容、科技感

---

## 1. 配色系统 (Color System)

### 主色板

| Token | 色值 | 用途 |
|-------|------|------|
| `--bg-primary` | `#0A0A0B` | 页面主背景 |
| `--bg-secondary` | `#111113` | 卡片/区块背景 |
| `--bg-tertiary` | `#1A1A1F` | 悬停态/输入框背景 |
| `--bg-elevated` | `#222228` | 弹窗/下拉菜单背景 |
| `--border-default` | `#2A2A32` | 默认分割线/边框 |
| `--border-subtle` | `#1E1E24` | 弱分割线 |

### 文字色

| Token | 色值 | 用途 |
|-------|------|------|
| `--text-primary` | `#EDEDEF` | 标题/正文主文字 |
| `--text-secondary` | `#8B8B8F` | 副标题/描述/日期 |
| `--text-tertiary` | `#5C5C63` | 占位符/禁用态文字 |
| `--text-inverse` | `#0A0A0B` | 深色文字（用于浅色按钮上） |

### 强调色

| Token | 色值 | 用途 |
|-------|------|------|
| `--accent-primary` | `#6C5CE7` | 主强调色（紫色）— 链接、按钮 |
| `--accent-hover` | `#7C6FF0` | 主强调色悬停态 |
| `--accent-muted` | `rgba(108,92,231,0.15)` | 标签背景/选中态 |
| `--success` | `#00D68F` | 成功状态 |
| `--warning` | `#FFAA00` | 警告状态 |
| `--error` | `#FF3B3B` | 错误状态 |

### 渐变

| 名称 | 值 | 用途 |
|------|-----|------|
| `gradient-hero` | `linear-gradient(135deg, #6C5CE7 0%, #A855F7 100%)` | Hero 区域标题高亮 |
| `gradient-card-border` | `linear-gradient(135deg, #2A2A32 0%, #1A1A1F 100%)` | 卡片边框渐变 |
| `gradient-glow` | `radial-gradient(circle at 50% 0%, rgba(108,92,231,0.12) 0%, transparent 70%)` | 页面顶部光晕 |

---

## 2. 字体规范 (Typography)

### 字体族
```
--font-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
```

### 字号阶梯

| 名称 | 大小 | 字重 | 行高 | 用途 |
|------|------|------|------|------|
| Display | 48px / 3rem | 700 | 1.15 | Hero 大标题 |
| H1 | 36px / 2.25rem | 700 | 1.2 | 文章标题 |
| H2 | 28px / 1.75rem | 600 | 1.3 | 章节标题 |
| H3 | 22px / 1.375rem | 600 | 1.4 | 子章节标题 |
| H4 | 18px / 1.125rem | 600 | 1.4 | 小标题 |
| Body Large | 18px / 1.125rem | 400 | 1.75 | 文章正文 |
| Body | 16px / 1rem | 400 | 1.7 | 默认正文 |
| Body Small | 14px / 0.875rem | 400 | 1.6 | 卡片描述/副文字 |
| Caption | 12px / 0.75rem | 500 | 1.5 | 标签/日期/元信息 |
| Code | 14px / 0.875rem | 400 | 1.6 | 代码块/行内代码 |

### 字间距
- **标题**: `-0.02em`（紧凑）
- **正文**: `0em`（正常）
- **大写字母/标签**: `0.05em`（宽松）

---

## 3. 间距系统 (Spacing)

基数: **4px**

| Token | 值 | 用途 |
|-------|------|------|
| `--space-1` | 4px | 极小间距（图标与文字） |
| `--space-2` | 8px | 小间距（标签内边距） |
| `--space-3` | 12px | 紧凑间距 |
| `--space-4` | 16px | 默认间距（卡片内边距） |
| `--space-5` | 20px | 组件间间距 |
| `--space-6` | 24px | 区块间间距 |
| `--space-8` | 32px | 大间距 |
| `--space-10` | 40px | 区块分隔 |
| `--space-12` | 48px | 页面节间距 |
| `--space-16` | 64px | 大区块分隔 |
| `--space-20` | 80px | 页面顶部/底部 |
| `--space-24` | 96px | Hero 区域 |

### 内容最大宽度
- **页面容器**: `max-width: 1200px`
- **文章正文**: `max-width: 720px`
- **宽内容（代码块/图片）**: `max-width: 960px`

---

## 4. 圆角 & 阴影

### 圆角

| Token | 值 | 用途 |
|-------|------|------|
| `--radius-sm` | 6px | 标签、小按钮 |
| `--radius-md` | 8px | 卡片、输入框 |
| `--radius-lg` | 12px | 大卡片、模态框 |
| `--radius-xl` | 16px | Hero 区域、特殊区块 |
| `--radius-full` | 9999px | 头像、圆形按钮 |

### 阴影

| Token | 值 | 用途 |
|-------|------|------|
| `shadow-card` | `0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)` | 卡片默认 |
| `shadow-card-hover` | `0 8px 25px rgba(0,0,0,0.5), 0 3px 10px rgba(0,0,0,0.3)` | 卡片悬停 |
| `shadow-glow` | `0 0 20px rgba(108,92,231,0.3)` | 强调元素发光 |

---

## 5. 组件规范

### 5.1 Header / 顶部导航

```
┌──────────────────────────────────────────────────────────────┐
│  [Logo]    Blog   Projects   About       [Search] [GitHub]  │
│  高度: 64px | 背景: --bg-primary + backdrop-blur(12px)       │
│  底边框: 1px solid --border-subtle                           │
│  position: sticky; top: 0; z-index: 100                     │
└──────────────────────────────────────────────────────────────┘
```

- **Logo**: 文字 Logo，20px，font-weight: 700，`--text-primary`
- **导航链接**: 16px，font-weight: 500，`--text-secondary`，hover → `--text-primary`
- **当前页**: `--accent-primary` 下划线（2px，offset 4px）
- **搜索图标**: 20x20px，`--text-secondary`
- **GitHub 图标**: 20x20px，链接到 GitHub 个人主页

### 5.2 文章卡片

```
┌─────────────────────────────────┐
│                                 │
│  标签: Vue.js                   │  ← Caption, --accent-muted bg
│                                 │
│  文章标题在这里                   │  ← H3, --text-primary
│  最多显示两行...                  │
│                                 │
│  文章摘要描述文字在这里，          │  ← Body Small, --text-secondary
│  最多三行，超出省略...            │
│                                 │
│  2024-03-15  ·  5 min read      │  ← Caption, --text-tertiary
│                                 │
└─────────────────────────────────┘

尺寸: 宽度自适应（Grid 布局）
内边距: 24px
背景: --bg-secondary
边框: 1px solid --border-default
圆角: --radius-md (8px)
悬停: border-color → --accent-primary, transform: translateY(-2px)
过渡: all 0.2s ease
```

### 5.3 标签 (Tag)

```
┌──────────┐
│  Vue.js  │
└──────────┘

高度: 28px
内边距: 4px 12px
背景: --accent-muted
文字: --accent-primary
字号: Caption (12px)
字重: 500
圆角: --radius-sm (6px)
悬停: 背景透明度增加到 0.25
```

### 5.4 按钮

**主按钮 (Primary)**
```
背景: --accent-primary
文字: #FFFFFF
内边距: 10px 20px
圆角: --radius-sm (6px)
字号: 14px, 字重: 600
悬停: --accent-hover + shadow-glow
过渡: all 0.15s ease
```

**幽灵按钮 (Ghost)**
```
背景: transparent
文字: --text-secondary
边框: 1px solid --border-default
内边距: 10px 20px
圆角: --radius-sm (6px)
悬停: 背景 → --bg-tertiary, 文字 → --text-primary
```

### 5.5 文章目录 (TOC)

```
位置: 右侧固定 (sticky, top: 96px)
宽度: 220px
标题: "目录" — Caption, --text-tertiary, 大写, letter-spacing: 0.05em

目录项:
  字号: 13px
  字重: 400
  颜色: --text-secondary
  左边框: 2px solid --border-subtle
  内边距: 6px 0 6px 12px
  
  当前项:
    颜色: --text-primary
    左边框: 2px solid --accent-primary
    字重: 500
```

### 5.6 代码块

```
背景: #0D0D10
边框: 1px solid --border-default
圆角: --radius-md (8px)
内边距: 20px
字体: --font-mono
字号: 14px
行高: 1.7

顶部栏:
  高度: 36px
  背景: --bg-tertiary
  显示: 语言名 + 复制按钮
  圆角: 8px 8px 0 0
```

### 5.7 Footer

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│  [Logo]                          Blog · Projects · About     │
│  一句个人签名                     GitHub · Twitter · Email    │
│                                                              │
│  ──────────────────────────────────────────────────────────  │
│  © 2025 [Name]. All rights reserved.                        │
│                                                              │
└──────────────────────────────────────────────────────────────┘

背景: --bg-primary
上边框: 1px solid --border-subtle
内边距: 48px 0 24px 0
文字: --text-tertiary
```

---

## 6. 页面布局

### 6.1 首页

```
┌─ Header (sticky) ─────────────────────────────────────────────┐
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  ● 顶部光晕效果 (gradient-glow)                                │
│                                                               │
│         Hi, I'm [Name] 👋                                     │
│         [渐变文字] Developer & Writer                          │
│         简短自我介绍，2-3 行                                    │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  最新文章                           [查看全部 →]               │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ 文章卡片1 │  │ 文章卡片2 │  │ 文章卡片3 │                    │
│  │          │  │          │  │          │                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ 文章卡片4 │  │ 文章卡片5 │  │ 文章卡片6 │                    │
│  │          │  │          │  │          │                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│  Footer                                                       │
└───────────────────────────────────────────────────────────────┘

Grid: 3 列, gap: 24px
响应式: 平板 2 列, 手机 1 列
```

### 6.2 文章详情页

```
┌─ Header (sticky) ─────────────────────────────────────────────┐
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  ← 返回博客                                                   │
│                                                               │
│  [标签]                                                       │
│  文章大标题 (H1)                                               │
│  日期 · 阅读时间 · 作者                                        │
│                                                               │
├──────────────────────────────────────────┬────────────────────┤
│                                          │                    │
│  文章正文内容区                            │   目录 (TOC)       │
│  max-width: 720px                        │   sticky           │
│                                          │   width: 220px     │
│  ## 二级标题                              │                    │
│  正文段落...                              │   · 二级标题        │
│                                          │   · 三级标题        │
│  ### 三级标题                             │   · ...            │
│  正文段落...                              │                    │
│                                          │                    │
│  ```代码块```                             │                    │
│                                          │                    │
├──────────────────────────────────────────┴────────────────────┤
│                                                               │
│  ← 上一篇    分享: [Twitter] [Copy Link]       下一篇 →       │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│  Footer                                                       │
└───────────────────────────────────────────────────────────────┘
```

### 6.3 关于页

```
┌─ Header ──────────────────────────────────────────────────────┐
├───────────────────────────────────────────────────────────────┤
│                                                               │
│  [头像]  圆形, 120px, border: 3px solid --accent-primary      │
│                                                               │
│  关于我 (H1)                                                  │
│  自我介绍段落...                                               │
│                                                               │
│  ── 技术栈 ──                                                 │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                         │
│  │Vue │ │TS  │ │Node│ │CSS │ │Git │                         │
│  └────┘ └────┘ └────┘ └────┘ └────┘                         │
│                                                               │
│  ── 时间线 / 经历 ──                                          │
│  2024  ● 某某公司 — 前端开发                                   │
│  2023  ● 某某项目 — 全栈开发                                   │
│                                                               │
│  ── 联系方式 ──                                                │
│  [GitHub] [Twitter] [Email]                                   │
│                                                               │
├───────────────────────────────────────────────────────────────┤
│  Footer                                                       │
└───────────────────────────────────────────────────────────────┘
```

---

## 7. 动画 & 交互

| 元素 | 触发 | 动画 | 时长 |
|------|------|------|------|
| 页面加载 | 进入 | 内容 fadeIn + translateY(20px→0) | 0.4s ease-out |
| 文章卡片 | 悬停 | translateY(-2px) + border 变色 | 0.2s ease |
| 导航链接 | 悬停 | 下划线从左到右展开 | 0.2s ease |
| 按钮 | 悬停 | 背景变亮 + glow shadow | 0.15s ease |
| TOC 当前项 | 滚动 | 左边框颜色过渡 | 0.2s ease |
| 页面切换 | 路由 | fadeIn 0.3s | 0.3s ease |
| 滚动 | 全局 | smooth scroll-behavior | - |
| 代码块复制 | 点击 | "已复制" tooltip 弹出 | 0.15s + 2s 自动消失 |

---

## 8. 响应式断点

| 断点 | 宽度 | 布局变化 |
|------|------|----------|
| Desktop | ≥1024px | 3 列网格，TOC 可见，侧边导航 |
| Tablet | 768-1023px | 2 列网格，TOC 隐藏（改为文章顶部展开） |
| Mobile | <768px | 1 列，汉堡菜单，全宽卡片 |

### 移动端适配要点
- Header 高度缩至 56px
- 导航折叠为汉堡菜单（右上角）
- 文章正文 padding: 16px
- 标题字号缩小约 20%
- 卡片间距缩小为 16px

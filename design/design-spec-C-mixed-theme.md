# 风格 C：混合主题博客 — Figma 设计规范

> 参考: 风格A(深色) + 风格B(浅色) 融合，支持一键切换
> 关键词: 暗亮双主题、CSS变量驱动、用户偏好、无缝过渡

---

## 1. 主题切换机制

### 实现方式
- 使用 CSS 自定义属性 (CSS Variables)
- `<html data-theme="light">` / `<html data-theme="dark">`
- 读取系统偏好: `prefers-color-scheme`
- 用户手动切换后存入 `localStorage`
- 过渡: `transition: background-color 0.3s, color 0.3s`

### 切换按钮
- 位置: Header 右侧, 搜索图标旁
- 图标: 太阳(light) / 月亮(dark), 24x24px
- 动画: 旋转 180deg + 缩放, 0.3s

---

## 2. 配色系统 — 双主题对照

### 背景色

| Token | Light | Dark |
|-------|-------|------|
| `--bg-primary` | `#FFFFFF` | `#0C0C0E` |
| `--bg-secondary` | `#F9FAFB` | `#131316` |
| `--bg-tertiary` | `#F3F4F6` | `#1C1C21` |
| `--bg-elevated` | `#FFFFFF` | `#242429` |
| `--border-default` | `#E5E7EB` | `#2C2C34` |
| `--border-subtle` | `#F0F0F2` | `#1F1F25` |

### 文字色

| Token | Light | Dark |
|-------|-------|------|
| `--text-primary` | `#111827` | `#EDEDEF` |
| `--text-secondary` | `#6B7280` | `#8B8B92` |
| `--text-tertiary` | `#9CA3AF` | `#5C5C65` |

### 强调色 (两个主题共用)

| Token | 色值 | 用途 |
|-------|------|------|
| `--accent-primary` | `#3B82F6` | 链接、按钮 |
| `--accent-hover` | `#2563EB` | 悬停态 |
| `--accent-muted-light` | `rgba(59,130,246,0.1)` | Light下标签背景 |
| `--accent-muted-dark` | `rgba(59,130,246,0.2)` | Dark下标签背景 |
| `--accent-secondary` | `#8B5CF6` | 次强调(紫) |

### 语义色

| Token | Light | Dark |
|-------|-------|------|
| `--success` | `#059669` | `#34D399` |
| `--warning` | `#D97706` | `#FBBF24` |
| `--error` | `#DC2626` | `#F87171` |

### 标签色

| 分类 | Light 背景/文字 | Dark 背景/文字 |
|------|-----------------|----------------|
| 前端 | `#DBEAFE` / `#1D4ED8` | `#1E3A5F` / `#60A5FA` |
| 后端 | `#D1FAE5` / `#059669` | `#14332A` / `#34D399` |
| 设计 | `#EDE9FE` / `#7C3AED` | `#2D2150` / `#A78BFA` |
| 随笔 | `#FEF3C7` / `#D97706` | `#3D2E0A` / `#FBBF24` |

### 特殊效果

| 效果 | Light | Dark |
|------|-------|------|
| Header 背景 | `rgba(255,255,255,0.85)` | `rgba(12,12,14,0.85)` |
| 代码块背景 | `#1E293B` | `#0D0D12` |
| 卡片阴影 | `0 2px 8px rgba(0,0,0,0.06)` | `0 2px 8px rgba(0,0,0,0.4)` |
| 页面光晕(仅Dark) | - | `radial-gradient(circle at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 60%)` |

---

## 3. 字体规范 (两个主题共用)

### 字体族
- 标题/正文: `Inter, -apple-system, BlinkMacSystemFont, sans-serif`
- 代码: `JetBrains Mono, Fira Code, monospace`

### 字号阶梯

| 名称 | 大小 | 字重 | 行高 | 用途 |
|------|------|------|------|------|
| Display | 48px | 750 | 1.1 | Hero 标题 |
| H1 | 36px | 700 | 1.2 | 文章标题 |
| H2 | 28px | 700 | 1.3 | 章节标题 |
| H3 | 22px | 600 | 1.4 | 子章节 |
| H4 | 18px | 600 | 1.5 | 小标题 |
| Body Large | 18px | 400 | 1.8 | 文章正文 |
| Body | 16px | 400 | 1.7 | 默认正文 |
| Body Small | 14px | 400 | 1.6 | 卡片描述 |
| Caption | 12px | 500 | 1.5 | 日期/标签 |
| Code | 14px | 400 | 1.6 | 代码 |

---

## 4. 间距 / 圆角 / 阴影 (两个主题共用)

### 间距 (4px 基数)
与风格 A/B 一致: space-1(4px) 到 space-20(80px)

### 内容宽度
- 页面容器: `max-width: 1140px`
- 文章正文: `max-width: 700px`
- 宽内容: `max-width: 920px`

### 圆角

| Token | 值 | 用途 |
|-------|----|------|
| `--radius-sm` | 6px | 标签 |
| `--radius-md` | 8px | 卡片 |
| `--radius-lg` | 12px | 大卡片 |
| `--radius-xl` | 16px | 特殊区块 |
| `--radius-full` | 9999px | 头像、胶囊 |

### 阴影 (主题感知)

| Token | Light | Dark |
|-------|-------|------|
| `shadow-card` | `0 1px 3px rgba(0,0,0,0.06)` | `0 1px 3px rgba(0,0,0,0.4)` |
| `shadow-card-hover` | `0 8px 24px rgba(0,0,0,0.08)` | `0 8px 24px rgba(0,0,0,0.5)` |
| `shadow-glow` | `0 0 0 3px rgba(59,130,246,0.15)` | `0 0 0 3px rgba(59,130,246,0.25)` |

---

## 5. 组件规范

### 5.1 主题切换按钮

```
+-------+
| sun/  |  位置: Header右侧
| moon  |  尺寸: 36x36px
+-------+  背景: --bg-tertiary
           圆角: --radius-md
           图标: 20x20px
           动画: 图标旋转180deg + scale(0.8->1)
           过渡: 0.3s cubic-bezier(0.4,0,0.2,1)
```

### 5.2 Header

- 高度: 64px
- 背景: 主题感知半透明 + backdrop-blur(12px)
- 底边框: `1px solid --border-subtle`
- Logo: 20px, weight 700
- 导航: 15px, weight 500, `--text-secondary`
- 右侧: [搜索] [主题切换] [GitHub]
- sticky top:0

### 5.3 文章卡片 (混合风格)

```
Light:
+-----------------------------------+
|  [标签] 前端                       |
|  文章标题                          |
|  摘要描述...                       |
|  日期 · 阅读时间                   |
+-----------------------------------+
边框: 1px solid --border-default
背景: --bg-primary
悬停: shadow-card-hover + translateY(-2px)

Dark: 同结构
边框: 1px solid --border-default
背景: --bg-secondary
悬停: border -> --accent-primary + translateY(-2px)
```

### 5.4 标签
- 胶囊形, 圆角 9999px
- 高度 26px, 内边距 3px 12px
- 背景/文字: 主题感知标签色
- 12px, weight 600

### 5.5 按钮

**主按钮**: 背景 `--accent-primary`, 文字 white, 圆角 8px
**次按钮**: 背景 transparent, 边框 `--border-default`, 文字 `--text-primary`
**幽灵按钮**: 仅文字 `--text-secondary`, 悬停变 `--text-primary`

### 5.6 文章目录 TOC
- 右侧 sticky, top 96px, 宽 220px
- 标题 "TABLE OF CONTENTS", 12px
- 项目: 13px, `--text-secondary`
- 当前项: `--accent-primary` + 左边框 2px
- Desktop可见, Tablet/Mobile隐藏

### 5.7 代码块
- 背景: 主题感知 (light用深蓝灰, dark用纯深色)
- 圆角 8px, 内边距 20px
- 语法高亮: 使用对应主题的高亮方案
- 顶部栏: 语言 + 复制按钮

### 5.8 Footer
- 背景: `--bg-secondary`
- 上边框: `--border-default`
- 两列: 左侧信息 | 右侧链接
- 版权: `--text-tertiary`

---

## 6. 页面布局

### 6.1 首页

```
+-- Header [Logo] [Nav] [Search] [Theme] [GH] ----+
+--------------------------------------------------+
|                                                  |
|  (Dark模式: 顶部光晕效果)                         |
|                                                  |
|  Hi, I'm [Name]                                  |
|  Developer & Writer                              |
|  简短自我介绍                                     |
|  [阅读博客]  [关于我]                              |
|                                                  |
+--------------------------------------------------+
|                                                  |
|  最新文章                          [查看全部 ->]  |
|                                                  |
|  [全部] [前端] [后端] [设计] [随笔]  <- 过滤器    |
|                                                  |
|  +--------+  +--------+  +--------+              |
|  | 卡片1  |  | 卡片2  |  | 卡片3  |              |
|  +--------+  +--------+  +--------+              |
|                                                  |
|  +--------+  +--------+  +--------+              |
|  | 卡片4  |  | 卡片5  |  | 卡片6  |              |
|  +--------+  +--------+  +--------+              |
|                                                  |
+--------------------------------------------------+
|  Footer                                          |
+--------------------------------------------------+

Grid: 3列 gap 24px
```

### 6.2 文章详情页

```
+-- Header ----------------------------------------+
+--------------------------------------------------+
|  <- 返回                                         |
|  [标签]                                          |
|  文章标题 (H1)                                    |
|  日期 · 阅读时间 · 作者                            |
+----- 正文 -----+----- TOC ----------------------+
|  Markdown渲染   |  TABLE OF CONTENTS             |
|  max-w: 700px  |  - 章节一                       |
|                |  - 章节二 (当前)                  |
|  ## 标题       |  - 章节三                        |
|  段落...       |                                 |
|  ```code```    |  sticky, 220px                  |
+----------------+---------------------------------+
|  上一篇  |  [分享按钮]  |  下一篇                  |
+--------------------------------------------------+
|  Footer                                          |
+--------------------------------------------------+
```

### 6.3 关于页 (与风格B类似)

头像 + 介绍 + 技术栈标签 + 经历时间线 + 联系方式

---

## 7. 动画和交互

| 元素 | 触发 | 动画 | 时长 |
|------|------|------|------|
| 主题切换 | 点击 | 所有颜色属性过渡 | 0.3s ease |
| 主题图标 | 切换 | rotate(180deg) + scale | 0.3s cubic-bezier |
| 页面加载 | 进入 | fadeIn + translateY | 0.35s ease-out |
| 卡片 | 悬停 | translateY(-2px) + 阴影/边框 | 0.2s ease |
| 导航链接 | 悬停 | 颜色过渡 | 0.15s |
| 按钮 | 悬停 | 背景/阴影过渡 | 0.15s |
| TOC | 滚动 | 当前项高亮过渡 | 0.2s |
| 页面 | 路由 | fadeIn | 0.3s |

### 主题切换特殊效果 (可选)
- 圆形扩散: 从切换按钮位置 clip-path circle 扩散
- 渐变过渡: 整页 opacity 0.9 -> 1, 0.2s

---

## 8. 响应式断点

| 断点 | 宽度 | 变化 |
|------|------|------|
| Desktop | >= 1024px | 3列, TOC可见 |
| Tablet | 768-1023px | 2列, TOC折叠 |
| Mobile | < 768px | 1列, 汉堡菜单 |

---

## 9. CSS 变量实现示例

```css
:root,
[data-theme="light"] {
  --bg-primary: #FFFFFF;
  --bg-secondary: #F9FAFB;
  --text-primary: #111827;
  --text-secondary: #6B7280;
  --accent-primary: #3B82F6;
  --border-default: #E5E7EB;
  /* ... */
}

[data-theme="dark"] {
  --bg-primary: #0C0C0E;
  --bg-secondary: #131316;
  --text-primary: #EDEDEF;
  --text-secondary: #8B8B92;
  --accent-primary: #3B82F6;
  --border-default: #2C2C34;
  /* ... */
}

* {
  transition: background-color 0.3s ease, 
              color 0.3s ease,
              border-color 0.3s ease,
              box-shadow 0.3s ease;
}
```

### 主题检测 JS 逻辑
```js
// 优先读取用户存储, 否则读系统偏好
const stored = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const theme = stored || (prefersDark ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', theme);
```

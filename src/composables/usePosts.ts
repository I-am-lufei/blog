export interface Post {
  title: string
  slug: string
  date: string
  tags: string[]
  description: string
  readingTime: number
  content: string
}

const posts: Post[] = [
  {
    title: 'Vue 3 Composition API 实战：构建可复用的状态管理',
    slug: 'vue3-composition-api',
    date: '2025-04-28',
    tags: ['Vue.js'],
    description: '深入探讨 Composition API 的核心概念，通过实际案例展示如何构建优雅的可复用逻辑。',
    readingTime: 8,
    content: `## 为什么选择 Composition API

Vue 3 引入的 Composition API 为我们提供了一种全新的方式来组织组件逻辑。与 Options API 相比，它允许我们按照功能而非选项类型来组织代码，使得复杂组件更易理解和维护。

在大型项目中，一个组件往往需要处理多个不相关的逻辑。使用 Options API 时，这些逻辑会被分散到不同的选项中（data、methods、computed 等），导致代码难以追踪。

## 核心概念详解

### ref 与 reactive

\`ref\` 用于定义基本类型的响应式数据，而 \`reactive\` 则用于定义对象类型的响应式数据。两者都是 Vue 3 响应式系统的核心。

\`\`\`javascript
import { ref, reactive, computed } from 'vue'

export function useCounter() {
  const count = ref(0)
  const doubled = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubled, increment }
}
\`\`\`

### 自定义组合函数

组合函数（Composables）是 Composition API 的精华所在。通过将相关的响应式状态和逻辑封装到函数中，我们可以在多个组件间轻松复用。

## 实际应用场景

下面我们通过几个实际场景来展示 Composition API 的强大之处，包括表单验证、数据获取、以及状态持久化等常见需求。

### 表单验证

使用组合函数封装表单验证逻辑，可以在不同表单中复用相同的验证规则：

\`\`\`javascript
export function useFormValidation(rules) {
  const errors = ref({})
  const isValid = computed(() => Object.keys(errors.value).length === 0)

  function validate(data) {
    errors.value = {}
    for (const [field, rule] of Object.entries(rules)) {
      if (!rule(data[field])) {
        errors.value[field] = \`\${field} is invalid\`
      }
    }
    return isValid.value
  }

  return { errors, isValid, validate }
}
\`\`\`

### 总结

Composition API 不仅让代码更有组织性，也为 TypeScript 提供了更好的类型推导支持。建议在新项目中优先使用 Composition API。`,
  },
  {
    title: 'TypeScript 高级类型体操：从入门到精通',
    slug: 'typescript-advanced-types',
    date: '2025-04-21',
    tags: ['TypeScript'],
    description: '掌握条件类型、映射类型、模板字面量类型等高级特性，写出更安全的代码。',
    readingTime: 12,
    content: `## 为什么要学高级类型

TypeScript 的类型系统是图灵完备的，这意味着你几乎可以用类型来表达任何逻辑。掌握高级类型不仅能让你写出更安全的代码，还能显著提升开发体验。

## 条件类型

条件类型是 TypeScript 类型系统中最强大的特性之一：

\`\`\`typescript
type IsString<T> = T extends string ? true : false

type A = IsString<'hello'> // true
type B = IsString<42>      // false
\`\`\`

## 映射类型

映射类型让我们可以基于已有类型创建新类型：

\`\`\`typescript
type Readonly<T> = {
  readonly [K in keyof T]: T[K]
}
\`\`\`

## 模板字面量类型

TypeScript 4.1 引入的模板字面量类型，让字符串操作也能享受类型安全：

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`
type ClickEvent = EventName<'click'> // 'onClick'
\`\`\`

## 总结

高级类型是 TypeScript 的核心竞争力，值得花时间深入学习。`,
  },
  {
    title: '现代 CSS 布局完全指南：Grid 与 Flexbox',
    slug: 'modern-css-layout',
    date: '2025-04-15',
    tags: ['CSS'],
    description: '告别浮动布局，拥抱现代 CSS，用最优雅的方式实现复杂页面布局。',
    readingTime: 10,
    content: `## 从浮动到 Flexbox 再到 Grid

CSS 布局经历了几个重要的演变阶段。从最早的 table 布局，到 float 布局，再到如今的 Flexbox 和 Grid，每一次进化都让前端开发变得更加简单和强大。

## Flexbox 基础

Flexbox 是一维布局模型，适合处理一行或一列的布局：

\`\`\`css
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
\`\`\`

## Grid 布局

Grid 是二维布局模型，适合处理更复杂的页面布局：

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
\`\`\`

## 总结

Flexbox 和 Grid 各有所长，在实际项目中通常会混合使用。`,
  },
  {
    title: '作为开发者，我如何高效管理时间',
    slug: 'time-management-for-developers',
    date: '2025-04-10',
    tags: ['随笔'],
    description: '分享我在日常开发工作中使用的时间管理方法和工具，保持高效产出。',
    readingTime: 6,
    content: `## 时间管理的重要性

作为开发者，我们每天都面临大量的任务：编码、Code Review、会议、学习新技术... 如果没有好的时间管理策略，很容易陷入忙碌但低效的状态。

## 番茄工作法

我最推荐的方法是番茄工作法。每 25 分钟专注工作，然后休息 5 分钟。这种节奏非常适合编程工作。

## 任务优先级

使用艾森豪威尔矩阵来区分任务的紧急程度和重要程度，避免把时间花在不重要的事情上。

## 工具推荐

- **Todoist**: 任务管理
- **Notion**: 知识管理
- **Forest**: 专注计时

## 总结

时间管理不是限制自由，而是让你有更多时间做真正重要的事。`,
  },
  {
    title: '用 Node.js 从零搭建一个博客 API',
    slug: 'nodejs-blog-api',
    date: '2025-04-05',
    tags: ['Node.js'],
    description: '使用 Express + MongoDB 构建 RESTful API，涵盖认证、分页、错误处理等核心功能。',
    readingTime: 15,
    content: `## 项目初始化

首先创建一个新的 Node.js 项目并安装必要的依赖：

\`\`\`bash
mkdir blog-api && cd blog-api
npm init -y
npm install express mongoose dotenv bcrypt jsonwebtoken
\`\`\`

## 项目结构

\`\`\`
blog-api/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── app.js
├── .env
└── package.json
\`\`\`

## 创建 Express 服务器

\`\`\`javascript
const express = require('express')
const app = express()

app.use(express.json())
app.use('/api/posts', require('./routes/posts'))

app.listen(3000, () => {
  console.log('Server running on port 3000')
})
\`\`\`

## 总结

通过这个项目，你可以学到 RESTful API 设计、MongoDB 数据建模、JWT 认证等核心技能。`,
  },
  {
    title: '我的第一个开源项目：回顾与反思',
    slug: 'first-open-source-project',
    date: '2025-03-28',
    tags: ['开源'],
    description: '从 0 star 到 1000+ star，分享开源项目维护过程中的经验和教训。',
    readingTime: 9,
    content: `## 起因

一切始于一个解决自己问题的小工具。我在日常开发中遇到了一个反复出现的痛点，于是决定写一个工具来自动化这个过程。

## 发布到 GitHub

把代码整理好，写了 README，创建了 GitHub 仓库。前两周几乎没有人关注。

## 转折点

在 Reddit 和 Twitter 上分享后，项目开始获得关注。最重要的是，有人开始提 Issue 和 PR。

## 维护的挑战

- **处理 Issue**: 需要耐心回应每一个问题
- **Review PR**: 保持代码质量的同时不打击贡献者积极性
- **版本管理**: 语义化版本控制很重要
- **文档维护**: 好的文档比代码更重要

## 收获

开源不仅提升了技术能力，更重要的是建立了社区连接。认识了很多优秀的开发者，也学到了很多课本上学不到的东西。

## 总结

如果你有一个好想法，不要犹豫，放到 GitHub 上吧。你永远不知道它会带你去哪里。`,
  },
]

export function usePosts() {
  function getAllPosts(): Post[] {
    return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  function getPostBySlug(slug: string): Post | undefined {
    return posts.find((p) => p.slug === slug)
  }

  function getPostsByTag(tag: string): Post[] {
    return getAllPosts().filter((p) => p.tags.includes(tag))
  }

  function getAllTags(): string[] {
    const tags = new Set<string>()
    posts.forEach((p) => p.tags.forEach((t) => tags.add(t)))
    return Array.from(tags)
  }

  function getAdjacentPosts(slug: string) {
    const all = getAllPosts()
    const idx = all.findIndex((p) => p.slug === slug)
    return {
      prev: idx < all.length - 1 ? all[idx + 1] : null,
      next: idx > 0 ? all[idx - 1] : null,
    }
  }

  return { getAllPosts, getPostBySlug, getPostsByTag, getAllTags, getAdjacentPosts }
}

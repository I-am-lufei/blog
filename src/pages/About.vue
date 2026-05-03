<script setup lang="ts">
import avatarUrl from '@/assets/avatar-devlog.svg'

const skills = [
  'Vue.js', 'React', 'TypeScript', 'Node.js', 'TailwindCSS',
  'Git', 'Docker', 'PostgreSQL', 'MongoDB', 'Vite',
]

const timeline = [
  { year: '2025', title: '全栈开发工程师', desc: '负责公司核心产品前端架构设计与开发' },
  { year: '2024', title: '前端开发工程师', desc: '参与多个中大型项目的前端开发与优化' },
  { year: '2023', title: '初入前端', desc: '开始系统学习前端开发，完成多个个人项目' },
]
</script>

<template>
  <div class="mx-auto max-w-[720px] px-6 pb-16 pt-12">
    <!-- Avatar + Intro -->
    <div class="mb-12 flex flex-col items-center text-center">
      <div
        class="avatar-frame mb-6 flex h-[128px] w-[128px] items-center justify-center rounded-full"
      >
        <img
          :src="avatarUrl"
          alt="DevLog avatar"
          class="h-[116px] w-[116px] rounded-full object-cover"
        />
      </div>
      <h1 class="hero-title-glow mb-2 text-4xl font-bold">关于我</h1>
      <p class="body-text-glow text-lg text-text-secondary">前端开发工程师 / 技术写作者</p>
    </div>

    <div class="space-y-8 text-[17px] leading-relaxed text-text-secondary">
      <p>
        Hi！我是一名热爱技术的前端开发者。平时喜欢探索新技术，写写技术博客，偶尔也会做一些开源项目。
      </p>
      <p>
        这个博客是我记录技术成长的地方，主要分享 Web 前端开发、UI 设计、以及一些工作和生活中的思考。
        希望这些内容能对你有所帮助。
      </p>
    </div>

    <!-- Skills -->
    <div class="mt-12">
      <h2 class="section-title-glow mb-6 text-xl font-semibold text-text-primary">技术栈</h2>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="skill in skills"
          :key="skill"
          class="rounded-md bg-accent-muted px-3 py-1.5 text-sm font-medium text-accent"
        >
          {{ skill }}
        </span>
      </div>
    </div>

    <!-- Timeline -->
    <div class="mt-12">
      <h2 class="section-title-glow mb-6 text-xl font-semibold text-text-primary">经历</h2>
      <div class="space-y-6">
        <div
          v-for="item in timeline"
          :key="item.year"
          class="flex gap-4"
        >
          <div class="flex flex-col items-center">
            <div class="h-3 w-3 rounded-full bg-accent" />
            <div class="w-px flex-1 bg-border-default" />
          </div>
          <div class="pb-6">
            <div class="mb-1 text-xs font-medium text-text-tertiary">{{ item.year }}</div>
            <div class="soft-text-glow mb-1 font-semibold text-text-primary">{{ item.title }}</div>
            <div class="text-sm text-text-secondary">{{ item.desc }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact -->
    <div class="mt-12">
      <h2 class="section-title-glow mb-6 text-xl font-semibold text-text-primary">联系我</h2>
      <div class="flex gap-4">
        <a
          href="https://github.com"
          target="_blank"
          class="flex items-center gap-2 rounded-md bg-bg-secondary px-4 py-2 text-sm text-text-secondary no-underline transition-all hover:bg-bg-tertiary hover:text-text-primary"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          class="flex items-center gap-2 rounded-md bg-bg-secondary px-4 py-2 text-sm text-text-secondary no-underline transition-all hover:bg-bg-tertiary hover:text-text-primary"
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          Twitter
        </a>
        <a
          href="mailto:hello@example.com"
          class="flex items-center gap-2 rounded-md bg-bg-secondary px-4 py-2 text-sm text-text-secondary no-underline transition-all hover:bg-bg-tertiary hover:text-text-primary"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          Email
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.avatar-frame {
  position: relative;
  background:
    linear-gradient(var(--color-bg-primary), var(--color-bg-primary)) padding-box,
    conic-gradient(from 160deg, var(--color-accent), #00d68f, #8b7ff0, var(--color-accent)) border-box;
  border: 2px solid transparent;
  box-shadow:
    0 0 0 8px rgba(108, 92, 231, 0.08),
    0 18px 48px rgba(0, 0, 0, 0.35),
    0 0 34px rgba(108, 92, 231, 0.22);
  animation: avatar-float 7s ease-in-out infinite;
}

.avatar-frame::before {
  content: "";
  position: absolute;
  inset: -10px;
  border-radius: inherit;
  background: radial-gradient(circle, rgba(108, 92, 231, 0.26), transparent 68%);
  filter: blur(12px);
  opacity: 0.55;
  z-index: -1;
}

@keyframes avatar-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-6px);
  }
}
</style>

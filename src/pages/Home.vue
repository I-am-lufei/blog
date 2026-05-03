<script setup lang="ts">
import ArticleCard from '@/components/ArticleCard.vue'
import { usePosts } from '@/composables/usePosts'

const { getAllPosts } = usePosts()
const posts = getAllPosts().slice(0, 6)
</script>

<template>
  <div class="relative">
    <!-- Glow effect -->
    <div
      class="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2"
      style="background: radial-gradient(circle, rgba(108,92,231,0.12) 0%, transparent 70%)"
    />

    <div class="mx-auto max-w-[1200px] px-6">
      <!-- Hero -->
      <section class="relative pb-16 pt-24 text-center">
        <p class="mb-4 text-base text-text-secondary soft-text-glow">Hi, I'm here 👋</p>
        <h1 class="hero-title-glow mb-4 text-5xl font-bold leading-[1.15]">
          I write about<br />
          <span
            class="accent-text-glow bg-gradient-to-r from-accent to-purple-400 bg-clip-text text-transparent"
          >Code &amp; Design</span>
        </h1>
        <p class="mx-auto max-w-[560px] text-lg text-text-secondary body-text-glow">
          一个前端开发者的技术博客，分享 Web 开发、UI 设计和开源项目的思考与实践。
        </p>
      </section>

      <!-- Latest Posts -->
      <section class="pb-16">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="section-title-glow text-[22px] font-semibold text-text-primary">最新文章</h2>
          <router-link to="/blog" class="text-sm text-text-secondary transition-colors hover:text-accent">
            查看全部 →
          </router-link>
        </div>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ArticleCard
            v-for="post in posts"
            :key="post.slug"
            :title="post.title"
            :description="post.description"
            :date="post.date"
            :reading-time="post.readingTime"
            :tags="post.tags"
            :slug="post.slug"
          />
        </div>
      </section>
    </div>
  </div>
</template>

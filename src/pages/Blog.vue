<script setup lang="ts">
import { ref, computed } from 'vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { usePosts } from '@/composables/usePosts'

const { getAllPosts, getAllTags } = usePosts()
const activeTag = ref<string | null>(null)

const allTags = getAllTags()

const filteredPosts = computed(() => {
  const posts = getAllPosts()
  if (!activeTag.value) return posts
  return posts.filter((p) => p.tags.includes(activeTag.value!))
})

function toggleTag(tag: string) {
  activeTag.value = activeTag.value === tag ? null : tag
}
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-6 pb-16 pt-12">
    <h1 class="hero-title-glow mb-2 text-4xl font-bold">Blog</h1>
    <p class="body-text-glow mb-8 text-text-secondary">所有文章，按时间倒序排列。</p>

    <!-- Tag Filter -->
    <div class="mb-8 flex flex-wrap gap-2">
      <button
        class="rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200"
        :class="
          !activeTag
            ? 'border-accent bg-accent text-white shadow-[0_0_12px_rgba(108,92,231,0.3)]'
            : 'border-border-default bg-bg-tertiary text-text-secondary hover:border-accent/40 hover:text-text-primary'
        "
        @click="activeTag = null"
      >
        全部
      </button>
      <button
        v-for="tag in allTags"
        :key="tag"
        class="rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200"
        :class="
          activeTag === tag
            ? 'border-accent bg-accent text-white shadow-[0_0_12px_rgba(108,92,231,0.3)]'
            : 'border-border-default bg-bg-tertiary text-text-secondary hover:border-accent/40 hover:text-text-primary'
        "
        @click="toggleTag(tag)"
      >
        {{ tag }}
      </button>
    </div>

    <!-- Posts Grid -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <ArticleCard
        v-for="post in filteredPosts"
        :key="post.slug"
        :title="post.title"
        :description="post.description"
        :date="post.date"
        :reading-time="post.readingTime"
        :tags="post.tags"
        :slug="post.slug"
      />
    </div>

    <div v-if="filteredPosts.length === 0" class="py-20 text-center text-text-tertiary">
      没有找到相关文章。
    </div>
  </div>
</template>

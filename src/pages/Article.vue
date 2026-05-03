<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import MarkdownIt from 'markdown-it'
import TagBadge from '@/components/TagBadge.vue'
import { usePosts } from '@/composables/usePosts'

const route = useRoute()
const { getPostBySlug, getAdjacentPosts } = usePosts()

const slug = computed(() => route.params.slug as string)
const post = computed(() => getPostBySlug(slug.value))
const adjacent = computed(() => getAdjacentPosts(slug.value))

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
})

const renderedContent = computed(() => {
  if (!post.value) return ''
  return md.render(post.value.content)
})

interface TocItem {
  id: string
  text: string
  level: number
}

const tocItems = ref<TocItem[]>([])
const activeId = ref('')

function extractToc() {
  nextTick(() => {
    const article = document.querySelector('.article-body')
    if (!article) return
    const headings = article.querySelectorAll('h2, h3')
    tocItems.value = Array.from(headings).map((h, i) => {
      const id = `heading-${i}`
      h.setAttribute('id', id)
      return {
        id,
        text: h.textContent || '',
        level: parseInt(h.tagName[1]),
      }
    })
  })
}

function onScroll() {
  const headings = tocItems.value.map((t) => document.getElementById(t.id))
  for (let i = headings.length - 1; i >= 0; i--) {
    const el = headings[i]
    if (el && el.getBoundingClientRect().top <= 120) {
      activeId.value = tocItems.value[i].id
      return
    }
  }
  if (tocItems.value.length > 0) activeId.value = tocItems.value[0].id
}

onMounted(() => {
  extractToc()
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-6 pb-16 pt-8">
    <div v-if="post">
      <!-- Back -->
      <router-link to="/blog" class="mb-8 inline-block text-sm text-text-secondary no-underline hover:text-accent">
        ← 返回博客
      </router-link>

      <!-- Article Header -->
      <div class="mb-12 max-w-[720px]">
        <div class="mb-3 flex gap-2">
          <TagBadge v-for="tag in post.tags" :key="tag" :label="tag" />
        </div>
        <h1 class="hero-title-glow mb-3 text-4xl font-bold leading-tight">
          {{ post.title }}
        </h1>
        <div class="text-sm text-text-tertiary">
          {{ post.date }} &middot; {{ post.readingTime }} min read
        </div>
      </div>

      <!-- Content + TOC -->
      <div class="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_220px]">
        <article class="article-body max-w-[720px]" v-html="renderedContent" />

        <aside v-if="tocItems.length > 0" class="hidden lg:block">
          <div class="sticky top-24">
            <div class="mb-4 text-xs font-medium uppercase tracking-widest text-text-tertiary">
              目录
            </div>
            <ul class="space-y-0">
              <li
                v-for="item in tocItems"
                :key="item.id"
                class="border-l-2 py-1.5 text-[13px] transition-all duration-200"
                :class="[
                  activeId === item.id
                    ? 'border-accent font-medium text-text-primary'
                    : 'border-border-subtle text-text-secondary',
                  item.level === 3 ? 'pl-6' : 'pl-3',
                ]"
              >
                <a
                  :href="`#${item.id}`"
                  class="no-underline transition-colors hover:text-text-primary"
                  :class="activeId === item.id ? 'text-text-primary' : 'text-text-secondary'"
                >
                  {{ item.text }}
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <!-- Nav: Prev / Next -->
      <div class="mt-16 flex items-center justify-between border-t border-border-subtle pt-8">
        <router-link
          v-if="adjacent.prev"
          :to="`/blog/${adjacent.prev.slug}`"
          class="text-sm text-text-secondary no-underline hover:text-accent"
        >
          ← {{ adjacent.prev.title }}
        </router-link>
        <span v-else />
        <router-link
          v-if="adjacent.next"
          :to="`/blog/${adjacent.next.slug}`"
          class="text-right text-sm text-text-secondary no-underline hover:text-accent"
        >
          {{ adjacent.next.title }} →
        </router-link>
      </div>
    </div>

    <div v-else class="py-20 text-center text-text-tertiary">
      文章未找到。
    </div>
  </div>
</template>

<style>
.article-body h2 {
  font-size: 28px;
  font-weight: 600;
  margin: 40px 0 16px;
  letter-spacing: 0;
  color: var(--color-text-primary);
  text-shadow:
    0 0 18px rgba(108, 92, 231, 0.24),
    0 2px 18px rgba(0, 0, 0, 0.45);
}

.article-body h3 {
  font-size: 22px;
  font-weight: 600;
  margin: 32px 0 12px;
  color: var(--color-text-primary);
  text-shadow:
    0 0 14px rgba(139, 127, 240, 0.2),
    0 2px 14px rgba(0, 0, 0, 0.4);
}

.article-body p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
}

.article-body ul,
.article-body ol {
  margin: 0 0 20px 24px;
  color: var(--color-text-secondary);
  font-size: 17px;
  line-height: 1.8;
}

.article-body li {
  margin-bottom: 4px;
}

.article-body strong {
  color: var(--color-text-primary);
  font-weight: 600;
  text-shadow: 0 0 12px rgba(108, 92, 231, 0.18);
}

.article-body a {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.article-body pre {
  background: #0D0D10;
  border: 1px solid var(--color-border-default);
  border-radius: 8px;
  padding: 20px;
  margin: 24px 0;
  overflow-x: auto;
}

.article-body pre code {
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.7;
  color: #A8B2D1;
  background: none;
  padding: 0;
}

.article-body code {
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 2px 6px;
  background: var(--color-bg-tertiary);
  border-radius: 4px;
  color: var(--color-text-primary);
}

.article-body blockquote {
  border-left: 3px solid var(--color-accent);
  padding-left: 16px;
  margin: 24px 0;
  color: var(--color-text-secondary);
  font-style: italic;
}

.article-body hr {
  border: none;
  border-top: 1px solid var(--color-border-subtle);
  margin: 40px 0;
}
</style>

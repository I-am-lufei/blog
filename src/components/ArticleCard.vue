<script setup lang="ts">
import TagBadge from './TagBadge.vue'

defineProps<{
  title: string
  description: string
  date: string
  readingTime: number
  tags: string[]
  slug: string
}>()
</script>

<template>
  <router-link
    :to="`/blog/${slug}`"
    class="group flex flex-col rounded-xl border border-border-default bg-bg-secondary/90 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_12px_32px_rgba(0,0,0,0.5),0_0_28px_rgba(108,92,231,0.16)]"
  >
    <div class="mb-4 flex flex-wrap gap-2">
      <TagBadge v-for="tag in tags" :key="tag" :label="tag" />
    </div>
    <h3 class="card-title-glow mb-3 line-clamp-2 text-[17px] font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-light">
      {{ title }}
    </h3>
    <p class="mb-5 line-clamp-3 flex-1 text-sm leading-relaxed text-text-secondary">
      {{ description }}
    </p>
    <div class="mt-auto border-t border-border-subtle pt-4 text-xs text-text-tertiary">
      {{ date }} &middot; {{ readingTime }} min read
    </div>
  </router-link>
</template>

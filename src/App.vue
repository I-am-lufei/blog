<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="site-atmosphere" aria-hidden="true">
    <div class="code-rain">
      <div class="rain-column rain-column-1">const flow = ref(true)<br />watch(route, render)<br />await nextTick()<br />grid / insight<br />computed(meta)</div>
      <div class="rain-column rain-column-2">interface Post<br />tags: string[]<br />slug: string<br />date: ISO<br />render(markdown)</div>
      <div class="rain-column rain-column-3">--accent #6C5CE7<br />color-mix()<br />blur(24px)<br />translate3d<br />opacity: .72</div>
      <div class="rain-column rain-column-4">router.push()<br />usePosts()<br />getAllTags()<br />defineProps<br />export default</div>
      <div class="rain-column rain-column-5">&lt;template&gt;<br />&lt;article&gt;<br />v-for="post"<br />:key="slug"<br />&lt;/template&gt;</div>
      <div class="rain-column rain-column-6">npm run build<br />vite ready<br />module graph<br />hot update<br />chunk: app</div>
      <div class="rain-column rain-column-7">function craft()<br />return clarity<br />map(posts)<br />filter(tag)<br />sort(date)</div>
      <div class="rain-column rain-column-8">01001011<br />10110100<br />01101110<br />11001001<br />00110111</div>
      <div class="rain-column rain-column-9">const light<br />shadow-soft<br />border-subtle<br />bg-elevated<br />text-primary</div>
      <div class="rain-column rain-column-10">async setup()<br />hydrate()<br />mount('#app')<br />scrollBehavior<br />history.state</div>
    </div>
  </div>
  <SiteHeader />
  <main class="flex-1">
    <router-view />
  </main>
  <SiteFooter />
</template>

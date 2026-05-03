<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const mobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Blog', path: '/blog' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
]

function isActive(path: string) {
  return route.path === path || route.path.startsWith(path + '/')
}
</script>

<template>
  <header class="sticky top-0 z-50 h-16 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-xl">
    <div class="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
      <router-link to="/" class="brand-text-glow text-xl font-bold text-text-primary no-underline hover:text-text-primary">
        DevLog
      </router-link>

      <nav class="hidden items-center gap-8 md:flex">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="relative py-1 text-[15px] font-medium transition-colors duration-150"
          :class="isActive(link.path) ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'"
        >
          {{ link.name }}
          <span
            v-if="isActive(link.path)"
            class="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-accent"
          />
        </router-link>
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener"
          class="flex h-9 w-9 items-center justify-center rounded-md text-text-secondary transition-all hover:bg-bg-tertiary hover:text-text-primary"
        >
          <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>

        <button
          class="flex h-9 w-9 items-center justify-center rounded-md text-text-secondary md:hidden hover:bg-bg-tertiary hover:text-text-primary"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M3 12h18M3 6h18M3 18h18"/>
          </svg>
          <svg v-else width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>

    <Transition name="slide">
      <div
        v-if="mobileMenuOpen"
        class="border-b border-border-subtle bg-bg-primary px-6 py-4 md:hidden"
      >
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="block py-2 text-[15px] font-medium no-underline"
          :class="isActive(link.path) ? 'text-accent' : 'text-text-secondary'"
          @click="mobileMenuOpen = false"
        >
          {{ link.name }}
        </router-link>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

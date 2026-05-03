<template>
  <footer class="mt-16 border-t border-border-subtle">
    <div class="mx-auto max-w-[1200px] px-6 pb-6 pt-12">
      <div class="flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <div>
          <div class="mb-2 text-lg font-bold text-text-primary">DevLog</div>
          <p class="text-sm text-text-tertiary">Code, Design & Everything in Between</p>
        </div>
        <div class="flex gap-16">
          <div>
            <div class="mb-4 text-xs font-semibold uppercase tracking-widest text-text-tertiary">
              导航
            </div>
            <div class="flex flex-col gap-3">
              <router-link to="/blog" class="text-sm text-text-secondary transition-colors hover:text-text-primary">Blog</router-link>
              <router-link to="/projects" class="text-sm text-text-secondary transition-colors hover:text-text-primary">Projects</router-link>
              <router-link to="/about" class="text-sm text-text-secondary transition-colors hover:text-text-primary">About</router-link>
            </div>
          </div>
          <div>
            <div class="mb-4 text-xs font-semibold uppercase tracking-widest text-text-tertiary">
              社交
            </div>
            <div class="flex flex-col gap-3">
              <a href="https://github.com" target="_blank" class="text-sm text-text-secondary transition-colors hover:text-text-primary">GitHub</a>
              <a href="https://twitter.com" target="_blank" class="text-sm text-text-secondary transition-colors hover:text-text-primary">Twitter</a>
              <a href="mailto:hello@example.com" class="text-sm text-text-secondary transition-colors hover:text-text-primary">Email</a>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-8 border-t border-border-subtle pt-6 text-center text-[13px] text-text-tertiary">
        &copy; {{ new Date().getFullYear() }} DevLog. All rights reserved.
      </div>
    </div>
  </footer>
</template>

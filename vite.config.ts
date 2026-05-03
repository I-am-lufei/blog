import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

function getGitHubPagesBase() {
  const repository = process.env.GITHUB_REPOSITORY
  if (!repository) return '/'

  const [owner, repo] = repository.split('/')
  return repo === `${owner}.github.io` ? '/' : `/${repo}/`
}

export default defineConfig({
  base: getGitHubPagesBase(),
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})

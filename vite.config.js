import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/EG5/', // ⚠️ここをご自身のGitHubのリポジトリ名に書き換えてください！
})
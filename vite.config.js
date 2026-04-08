import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project URL: https://<user>.github.io/<repo>/
// CI sets GITHUB_REPOSITORY=owner/repo → base is /<repo>/
const repoSlug = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repoSlug ? `/${repoSlug}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
})

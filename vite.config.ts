import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        precompress: true,
        strict: true,
      }),
      compilerOptions: {
        runes: true,
      },
      inlineStyleThreshold: 25600,
      paths: {
        origin: 'https://paulmuller.dev',
        relative: true,
      },
    }),
  ],
})

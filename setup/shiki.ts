import { defineShikiSetup } from '@slidev/types'

export default defineShikiSetup(() => {
  return {
    themes: {
      dark: 'github-dark',
      light: 'github-light',
    },
    transformers: [],
    langAlias: {
      ts: 'typescript',
      js: 'javascript',
    },
  }
})
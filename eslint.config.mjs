import withNuxt from './.nuxt/eslint.config.mjs'
import vuePlugin from 'eslint-plugin-vue'
import typescriptPlugin from '@typescript-eslint/eslint-plugin'

const isProduction = process.env.NODE_ENV === 'production'

export default withNuxt({
  plugins: {
    vue: vuePlugin,
    '@typescript-eslint': typescriptPlugin // Add TypeScript ESLint plugin
  },
  rules: {
    'no-console': isProduction ? 'error' : 'warn',
    'no-debugger': isProduction ? 'error' : 'warn',
    'no-unused-vars': isProduction ? 'error' : 'warn',
    'comma-dangle': ['error', 'never'],
    'quotes': ['error', 'single'],
    'indent': ['error', 2], // for JavaScript
    'vue/html-indent': ['error', 2], // for HTML in Vue templates
    'semi': ['error', 'never'],
    'vue/multi-word-component-names': 'off',
    'vue/no-async-in-computed-properties': 'off',
    'space-before-function-paren': [
      'error',
      {
        anonymous: 'always', // No space for anonymous functions
        named: 'always',    // Space for named functions (methods)
        asyncArrow: 'always' // No space for async arrow functions
      }
    ],
    '@typescript-eslint/no-explicit-any': 'off' // Disable no-explicit-any rule
  }
})

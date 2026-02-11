<template>
  <div class="view-page">
    <div v-if="loading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">
      <h2>😕 Paste Not Found</h2>
      <p>This paste doesn't exist or has expired.</p>
      <router-link to="/" class="btn btn-primary">Create New Paste</router-link>
    </div>
    <div v-else-if="paste">
      <div class="view-header">
        <h1 class="view-title">{{ paste.title || 'Untitled' }}</h1>
        <div class="view-meta">
          <span class="meta-item">{{ languageDisplay }}</span>
          <span class="meta-item">{{ formatDate(paste.created_at) }}</span>
          <span class="meta-item">{{ paste.views }} views</span>
        </div>
      </div>
      
      <div class="code-block">
        <div class="code-header">
          <span class="code-lang">{{ languageDisplay }}</span>
          <button class="btn-copy" @click="copyCode">
            {{ copied ? '✓ Copied!' : '📋 Copy' }}
          </button>
        </div>
        <pre><code :class="'language-' + paste.language" ref="codeEl">{{ paste.content }}</code></pre>
      </div>
      
      <div class="actions">
        <router-link to="/" class="btn btn-secondary">+ New Paste</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePasteStore } from '../stores/paste'
import hljs from 'highlight.js/lib/core'
import 'highlight.js/styles/github-dark.css'

// Language imports for highlight.js
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import java from 'highlight.js/lib/languages/java'
import cpp from 'highlight.js/lib/languages/cpp'
import csharp from 'highlight.js/lib/languages/csharp'
import php from 'highlight.js/lib/languages/php'
import ruby from 'highlight.js/lib/languages/ruby'
import go from 'highlight.js/lib/languages/go'
import rust from 'highlight.js/lib/languages/rust'
import swift from 'highlight.js/lib/languages/swift'
import sql from 'highlight.js/lib/languages/sql'
import bash from 'highlight.js/lib/languages/bash'
import xml from 'highlight.js/lib/languages/xml'
import json from 'highlight.js/lib/languages/json'
import yaml from 'highlight.js/lib/languages/yaml'
import markdown from 'highlight.js/lib/languages/markdown'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('python', python)
hljs.registerLanguage('java', java)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('csharp', csharp)
hljs.registerLanguage('php', php)
hljs.registerLanguage('ruby', ruby)
hljs.registerLanguage('go', go)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('swift', swift)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('xml', xml)
hljs.registerLanguage('json', json)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('markdown', markdown)

const route = useRoute()
const store = usePasteStore()

const codeEl = ref(null)
const copied = ref(false)

const loading = computed(() => store.loading)
const error = computed(() => store.error)
const paste = computed(() => store.currentPaste)

const languageDisplay = computed(() => {
  const lang = paste.value?.language
  return lang === 'plaintext' ? 'Plain Text' : (lang || 'Plain Text')
})

async function loadPaste() {
  await store.getPaste(route.params.id)
}

function highlightCode() {
  if (codeEl.value && paste.value) {
    codeEl.value.removeAttribute('data-highlighted')
    hljs.highlightElement(codeEl.value)
  }
}

async function copyCode() {
  if (!paste.value) return
  
  await navigator.clipboard.writeText(paste.value.content)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

onMounted(loadPaste)
watch(paste, highlightCode)
</script>

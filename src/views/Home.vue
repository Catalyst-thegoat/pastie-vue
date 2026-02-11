<template>
  <div class="home">
    <!-- Stats -->
    <div class="stats">
      <div class="stat">
        <div class="stat-value">{{ store.stats.total_pastes }}</div>
        <div class="stat-label">Total Pastes</div>
      </div>
      <div class="stat">
        <div class="stat-value">{{ store.stats.total_views }}</div>
        <div class="stat-label">Total Views</div>
      </div>
    </div>
    
    <!-- Create Paste -->
    <section class="create-section">
      <h2 class="section-title">Share Code</h2>
      
      <form @submit.prevent="createPaste" class="create-form">
        <div class="form-row">
          <input 
            v-model="form.title" 
            type="text" 
            placeholder="Title (optional)"
            class="form-input"
          >
          <select v-model="form.language" class="form-select">
            <option value="plaintext">Plain Text</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="csharp">C#</option>
            <option value="php">PHP</option>
            <option value="ruby">Ruby</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
            <option value="swift">Swift</option>
            <option value="sql">SQL</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="json">JSON</option>
            <option value="bash">Bash</option>
            <option value="markdown">Markdown</option>
          </select>
          <select v-model="form.expires_in" class="form-select">
            <option value="">Never expires</option>
            <option value="1h">1 hour</option>
            <option value="1d">1 day</option>
            <option value="1w">1 week</option>
          </select>
        </div>
        
        <div class="editor-container">
          <div class="editor-header">
            <span class="editor-title">Paste your code here</span>
          </div>
          <textarea 
            v-model="form.content"
            class="editor" 
            placeholder="// Paste your code here..."
            required
          ></textarea>
        </div>
        
        <div class="actions">
          <button type="submit" class="btn btn-primary" :disabled="store.loading">
            {{ store.loading ? 'Creating...' : 'Create Paste' }}
          </button>
          <button type="button" class="btn btn-secondary" @click="clearForm">
            Clear
          </button>
        </div>
      </form>
    </section>
    
    <!-- Recent Pastes -->
    <section class="recent-section">
      <h2 class="section-title">Recent Pastes</h2>
      <div class="pastes-grid">
        <router-link 
          v-for="paste in store.recentPastes" 
          :key="paste.id"
          :to="'/view/' + paste.id"
          class="paste-card"
        >
          <div class="paste-title">{{ paste.title || 'Untitled' }}</div>
          <div class="paste-meta">
            <span class="paste-lang">{{ paste.language }}</span>
            <span>{{ formatDate(paste.created_at) }}</span>
          </div>
        </router-link>
        <div v-if="store.recentPastes.length === 0" class="empty-state">
          No pastes yet
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { usePasteStore } from '../stores/paste'
import { useRouter } from 'vue-router'

const store = usePasteStore()
const router = useRouter()

const form = reactive({
  title: '',
  content: '',
  language: 'plaintext',
  expires_in: ''
})

function clearForm() {
  form.title = ''
  form.content = ''
  form.language = 'plaintext'
  form.expires_in = ''
}

async function createPaste() {
  if (!form.content.trim()) return
  
  try {
    const result = await store.createPaste(form)
    router.push('/view/' + result.id)
  } catch (e) {
    alert('Error creating paste: ' + store.error)
  }
}

function formatDate(dateStr) {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date
  if (diff < 60000) return 'just now'
  if (diff < 3600000) return Math.floor(diff/60000) + 'm ago'
  if (diff < 86400000) return Math.floor(diff/3600000) + 'h ago'
  return date.toLocaleDateString()
}
</script>

<template>
  <div class="app">
    <header>
      <router-link to="/" class="logo">Pastie<span>.io</span></router-link>
      <nav class="nav">
        <router-link to="/">New Paste</router-link>
        <router-link to="/">Recent</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { usePasteStore } from './stores/paste'

const store = usePasteStore()

onMounted(() => {
  store.loadStats()
  store.loadRecentPastes()
})
</script>

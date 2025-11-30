<template>
  <header class="header animate-header">
    <h1 class="logo">☀️ Solar System</h1>
    <nav class="nav">
      <ul :class="['nav-list', { open: navOpen }]">
        <li v-for="p in planets" :key="p.id">
          <router-link :to="`/planet/${p.id}`">{{ p.name }}</router-link>
        </li>
      </ul>
      <button id="nav-toggle" class="nav-toggle" @click="$emit('toggle-nav')">☰</button>
    </nav>
    <button id="theme-toggle" class="btn" @click="$emit('toggle-theme')">Toggle Dark Mode</button>
  </header>
</template>

<script setup>
defineProps({
  planets: Array,
  navOpen: Boolean,
  theme: String
})
defineEmits(['toggle-nav','toggle-theme'])
</script>
<style scoped>
#theme-toggle{
    font-family:'Exo 2',sans-serif
}
</style>

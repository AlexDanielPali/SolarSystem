<template>
  <div>
    <HeaderBar
      :planets="planets"
      :nav-open="navOpen"
      :theme="theme"
      @toggle-nav="navOpen = !navOpen"
      @toggle-theme="toggleTheme"
    />

    <section class="hero animate-slide-up">
      <SolarCanvas :planets="planets" />
      <p class="tip">Click a planet name above to jump to its page.</p>
    </section>

    <!-- Router outlet -->
    <router-view />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import SolarCanvas from './components/SolarCanvas.vue'
import { PLANETS } from './data/planets.js'

const theme = ref('light')
const navOpen = ref(false)
const planets = PLANETS

onMounted(() => {
  const saved = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  theme.value = saved || (prefersDark ? 'dark' : 'light')
  document.documentElement.setAttribute('data-theme', theme.value)
})

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem('theme', theme.value)
}
</script>


<style scoped></style>

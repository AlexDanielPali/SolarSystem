<template>
  <div class="solar-container">
    <div class="sun"></div>

    <!-- Orbits and planets -->
    <template v-for="p in planets" :key="p.id">
      <div
        class="orbit"
        :style="{
          width: p.radius * 2 * scale + 'px',
          height: p.radius * 2 * scale + 'px'
        }"
      ></div>

      <div
        class="planet"
        :style="{
          '--radius': p.radius * scale + 'px',
          animationDuration: p.period + 's'
        }"
      >
        <span
          class="planet-body"
          :class="{ saturn: p.id === 'saturn' }"
          :style="{
            '--size': p.size * scale + 'px',
            '--color': p.color
          }"
        ></span>
        <span class="planet-label">{{ p.name }}</span>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  planets: { type: Array, default: () => [] }
})

function getScaleFactor(width) {
  if (width <= 400) return 0.48
  if (width <= 600) return 0.6
  if (width <= 768) return 0.7
  if (width <= 992) return 0.8
  if (width <= 1200) return 0.9
  return 1
}

const scale = ref(getScaleFactor(window.innerWidth))

function updateScale() {
  scale.value = getScaleFactor(window.innerWidth)
}

onMounted(() => {
  window.addEventListener('resize', updateScale)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateScale)
})
</script>

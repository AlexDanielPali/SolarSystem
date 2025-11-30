<template>
  <section :id="id" class="planet-card" :style="{ animationDelay: delay + 's' }">
    <h2>{{ title }}</h2>
    <p>{{ description }}</p>
    <ul>
      <li><strong>Diameter:</strong> {{ facts.diameter }}</li>
      <li><strong>Distance from Sun:</strong> {{ facts.distance }}</li>
      <li><strong>Moons:</strong> {{ facts.moons }}</li>
    </ul>
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  facts: { type: Object, default: () => ({}) },
  delay: { type: Number, default: 0 }
})
</script>

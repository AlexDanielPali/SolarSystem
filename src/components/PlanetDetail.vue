<template>
  <section class="planet-card">
    <h2>{{ planet.name }}</h2>
    <p>{{ planet.description }}</p>

    <!-- Tabs -->
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        :class="{ active: activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Tab content -->
    <div v-if="activeTab === 'Facts'">
      <h3>Facts</h3>
      <ul>
        <li><strong>Diameter:</strong> {{ planet.facts.diameter }}</li>
        <li><strong>Distance from Sun:</strong> {{ planet.facts.distance }}</li>
        <li><strong>Moons:</strong> {{ planet.facts.moons }}</li>
      </ul>
    </div>

    <div v-if="activeTab === 'Details'">
      <h3>Details</h3>
      <ul>
        <li><strong>Atmosphere:</strong> {{ planet.details.atmosphere }}</li>
        <li><strong>Surface:</strong> {{ planet.details.surface }}</li>
        <li><strong>Temperature:</strong> {{ planet.details.temperature }}</li>
      </ul>
    </div>

    <div v-if="activeTab === 'Exploration'">
      <h3>Exploration</h3>
      <ul>
        <li v-for="(mission, i) in planet.exploration" :key="i">{{ mission }}</li>
      </ul>
    </div>

    <router-link to="/">← Back to all planets</router-link>
  </section>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  planet: { type: Object, required: true }
})

const tabs = ['Facts', 'Details', 'Exploration']
const activeTab = ref('Facts')
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}
.tabs button {
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
  font-family: 'Exo 2', sans-serif;
}
.tabs button.active {
  background: var(--accent);
  color: #fff;
}
</style>

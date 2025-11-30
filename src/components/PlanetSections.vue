<template>
  <div>
    <PlanetCard
      v-for="(p,i) in planets"
      :key="p.id"
      :id="p.id"
      :title="p.name"
      :description="p.description"
      :facts="p.facts"
      :delay="0.15 + i*0.1"
    />
  </div>
</template>

<script setup>
import PlanetCard from './PlanetCard.vue'

defineProps({
  planets: { type: Array, default: () => [] }
})
</script>

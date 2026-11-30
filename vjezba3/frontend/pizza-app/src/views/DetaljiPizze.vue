<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getPizzaByNaziv } from '../api/pizze.js'

const route = useRoute()
const pizza = ref(null)

onMounted(async () => {
  pizza.value = await getPizzaByNaziv(route.params.naziv)
})
</script>

<template>
  <div class="mx-auto max-w-3xl p-8">

    <RouterLink to="/" class="text-orange-500 font-bold">
      ← Natrag na popis
    </RouterLink>

    <div v-if="pizza" class="mt-6 rounded-3xl bg-white p-6 shadow">

      <img
        :src="pizza.image_url"
        :alt="pizza.naziv"
        class="w-full rounded-2xl"
      />

      <h1 class="mt-4 text-3xl font-bold">
        {{ pizza.naziv }}
      </h1>

      <p class="mt-4">
        Sastojci: {{ pizza.sastojci.join(', ') }}
      </p>

      <h2 class="mt-4 text-xl font-bold">Cijene</h2>

      <p v-for="(cijena, velicina) in pizza.cijene" :key="velicina">
        {{ velicina }}:
        {{ cijena === null ? 'Nedostupno' : cijena + ' €' }}
      </p>

    </div>

  </div>
</template>
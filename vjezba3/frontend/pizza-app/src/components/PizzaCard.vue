
<script setup>

defineProps({
  pizza: Object,
  velicina: String,
  kolicina: Number,
  ukupnaKolicina: Number
})

const emit = defineEmits([
  'update:velicina',
  'povecaj',
  'smanji'
])

// Formatiranje cijene
const formatCijena = (cijena) =>
  new Intl.NumberFormat('hr-HR', {
    style: 'currency',
    currency: 'EUR'
  }).format(cijena)

// Formatiranje naziva veličine
function formatVelicina(velicina) {
  return velicina.charAt(0).toUpperCase() + velicina.slice(1)
}

</script>

<template>

  <article
    class="group flex flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
  >

    <!-- Slika -->
    <div class="relative h-48 overflow-hidden bg-linear-to-br from-orange-50 via-amber-50 to-orange-100">

      <img
        v-if="pizza.image_url"
        :src="pizza.image_url"
        :alt="pizza.naziv"
        class="h-full w-full object-cover"
      />

      <div
        v-else
        class="flex h-full w-full flex-col items-center justify-center gap-2"
      >
        <span class="text-6xl">🍕</span>
        <span class="text-xs font-medium text-orange-400">
          Slika pizze
        </span>
      </div>

      <span
        v-if="ukupnaKolicina > 0"
        class="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white"
      >
        {{ ukupnaKolicina }} odabrano
      </span>

    </div>

    <!-- Pizza informacije -->
    <div class="flex flex-1 flex-col p-4">

      <h3 class="text-lg font-bold">
        {{ pizza.naziv }}
      </h3>

      <RouterLink
        :to="'/pizze/' + encodeURIComponent(pizza.naziv)"
        class="mt-2 text-sm text-orange-500 hover:underline"
      >
        Pogledaj detalje
      </RouterLink>

      <!-- Opis -->
      <p class="mt-2 text-sm text-slate-500">
        {{ pizza.opis }}
      </p>

      <!-- Sastojci -->
      <p
        v-if="pizza.sastojci?.length"
        class="mt-2 text-xs text-slate-400"
      >
        Sastojci: {{ pizza.sastojci.join(', ') }}
      </p>

      <div class="mt-auto pt-4">

        <!-- Odabir veličine -->
        <label class="mb-2 block text-sm font-semibold text-slate-600">
          Veličina
        </label>

        <select
          :value="velicina ?? ''"
          @change="emit('update:velicina', $event.target.value)"
          class="w-full rounded-xl border border-orange-100 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-orange-400"
        >

          <option value="" disabled>
            Odaberi veličinu
          </option>

          <option
            v-for="(cijena, velicina) in pizza.cijene"
            :key="velicina"
            :value="velicina"
            :disabled="cijena === null"
          >
            {{ formatVelicina(velicina) }}
          </option>

        </select>

        <!-- Cijena odabrane veličine -->
        <div class="mt-4 flex items-center justify-between">

          <span class="text-xl font-extrabold text-orange-600">
            {{ formatCijena(pizza.cijene[velicina] ?? 0) }}
          </span>

          <span class="text-xs text-slate-400">
            po komadu
          </span>

        </div>

        <!-- Količina -->
        <div class="mt-4 flex items-center justify-between rounded-2xl bg-slate-50 p-1.5">

          <span class="pl-2 text-xs font-semibold text-slate-500">
            Količina
          </span>

          <div class="flex items-center gap-3">

            <button
              type="button"
              :disabled="kolicina === 0"
              @click="emit('smanji')"
              class="flex size-8 items-center justify-center rounded-xl bg-white text-lg font-bold shadow-sm transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>

            <span class="w-5 text-center text-sm font-bold">
              {{ kolicina }}
            </span>

            <button
              type="button"
              :disabled="!velicina"
              @click="emit('povecaj')"
              class="flex size-8 items-center justify-center rounded-xl bg-orange-500 text-lg font-bold text-white transition hover:bg-orange-600 disabled:opacity-40"
            >
              +
            </button>

          </div>
        </div>

      </div>
    </div>

  </article>

</template>

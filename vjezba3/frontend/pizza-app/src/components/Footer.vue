
<script setup>

defineProps({
  stavkeNarudzbe: Array,
  ukupnaKolicina: Number,
  ukupnaCijena: Number
})

const emit = defineEmits([
  'ocistiNarudzbu',
  'nastaviNarudzbu'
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

  <aside class="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm lg:sticky lg:top-6">

    <div class="mb-6 flex items-center justify-between">
      <h3 class="text-xl font-extrabold">
        Tvoja narudžba
      </h3>
      <span class="text-2xl">🛒</span>
    </div>

    <!-- Prazna košarica -->
    <div
      v-if="ukupnaKolicina === 0"
      class="rounded-2xl bg-slate-50 px-4 py-10 text-center"
    >
      <div class="mb-3 text-4xl">🍕</div>

      <p class="text-sm font-semibold text-slate-600">
        Košarica je prazna
      </p>

      <p class="mt-1 text-xs text-slate-400">
        Dodaj pizzu za početak narudžbe.
      </p>
    </div>

    <!-- Stavke košarice -->
    <div v-else class="space-y-4">

      <div
        v-for="stavka in stavkeNarudzbe"
        :key="`${stavka.id}-${stavka.velicina}`"
        class="flex items-start justify-between gap-3 border-b border-slate-100 pb-4"
      >

        <div>
          <p class="text-sm font-bold">
            {{ stavka.naziv }}
          </p>

          <p class="mt-1 text-xs text-slate-400">
            {{ formatVelicina(stavka.velicina) }}
          </p>

          <p class="mt-1 text-xs text-slate-500">
            {{ stavka.kolicina }} × {{ formatCijena(stavka.cijena) }}
          </p>
        </div>

        <span class="shrink-0 text-sm font-bold">
          {{ formatCijena(stavka.cijena * stavka.kolicina) }}
        </span>

      </div>
    </div>

    <!-- Ukupno -->
    <div class="mt-6 border-t border-slate-100 pt-5">

      <div class="flex items-center justify-between text-sm text-slate-500">
        <span>Ukupno pizza</span>
        <span>{{ ukupnaKolicina }}</span>
      </div>

      <div class="mt-4 flex items-center justify-between">
        <span class="font-bold">Ukupno</span>

        <span class="text-2xl font-extrabold text-orange-600">
          {{ formatCijena(ukupnaCijena) }}
        </span>
      </div>

    </div>

    <!-- Nastavi na narudžbu -->
    <button
      type="button"
      :disabled="ukupnaKolicina === 0"
      @click="emit('nastaviNarudzbu', stavkeNarudzbe)"
      class="mt-6 w-full rounded-2xl bg-orange-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Nastavi na narudžbu
    </button>

    <!-- Očisti narudžbu -->
    <button
      v-if="ukupnaKolicina > 0"
      type="button"
      @click="emit('ocistiNarudzbu')"
      class="mt-3 w-full py-2 text-sm font-medium text-slate-400 transition hover:text-red-500"
    >
      Očisti narudžbu
    </button>

  </aside>

</template>

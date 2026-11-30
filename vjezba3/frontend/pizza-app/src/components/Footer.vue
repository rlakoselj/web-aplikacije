<script setup>

import { ref } from 'vue'

const prezime = ref('')
const adresa = ref('')
const telefon = ref('')



const props = defineProps({
  stavkeNarudzbe: Array,
  ukupnaKolicina: Number,
  ukupnaCijena: Number,
  porukaNarudzbe: String,
  uspjesnaNarudzba: Boolean
})

function posaljiNarudzbu() {
  let narudzba = {
    prezime: prezime.value,
    adresa: adresa.value,
    telefon: telefon.value,
    stavke: props.stavkeNarudzbe
  }

  emit('nastaviNarudzbu', narudzba)
}

const emit = defineEmits([
  'ocistiNarudzbu',
  'nastaviNarudzbu',
  'obrisiStavku'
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

  <footer class="w-full rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">

    <div class="mb-6 flex items-center justify-between">
      <h3 class="text-xl font-extrabold">
        Tvoja narudžbaaaaaaaa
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

        <button
          type="button"
          @click="emit('obrisiStavku', stavka)"
          class="text-sm text-red-500 hover:text-red-700"
        >
          Obriši
        </button>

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
    <form @submit.prevent="posaljiNarudzbu" class="mt-6 space-y-3">

    <h3 class="font-bold">Podaci za dostavu</h3>

    <input
      v-model.trim="prezime"
      type="text"
      placeholder="Prezime"
      required
      class="w-full rounded-xl border p-3"
    />

    <input
      v-model.trim="adresa"
      type="text"
      placeholder="Adresa"
      required
      class="w-full rounded-xl border p-3"
    />

    <input
      v-model.trim="telefon"
      type="tel"
      placeholder="Broj telefona"
      required
      class="w-full rounded-xl border p-3"
    />

    <button
      type="submit"
      :disabled="ukupnaKolicina === 0 || !prezime || !adresa || !telefon"
      class="w-full rounded-2xl bg-orange-500 p-4 font-bold text-white disabled:opacity-40"
    >
      Pošalji narudžbu
    </button>

  </form>


  <p
    v-if="porukaNarudzbe"
    :class="uspjesnaNarudzba ? 'text-green-600' : 'text-red-600'"
    class="mt-4 text-center font-bold"
  >
    {{ porukaNarudzbe }}
  </p>

    <!-- Očisti narudžbu -->
    <button
      v-if="ukupnaKolicina > 0"
      type="button"
      @click="emit('ocistiNarudzbu')"
      class="mt-3 w-full py-2 text-sm font-medium text-slate-400 transition hover:text-red-500"
    >
      Očisti narudžbu
    </button>

  </footer>

</template>

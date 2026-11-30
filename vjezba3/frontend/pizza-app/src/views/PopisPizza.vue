<script setup>
import { ref, computed, onMounted } from 'vue'
import Header from "../components/Header.vue"
import PizzaCard from "../components/PizzaCard.vue"
import Footer from "../components/Footer.vue"

import { getPizze, getPizzaByNaziv } from '../api/pizze.js'
import { postNarudzba } from '../api/narudzbe.js'


onMounted(async () => {
  // dohvati pizze sa backenda kada učitam stranicu (onMounted)
  // kada učitam stranicu, pošalji HTTP GET zahtjev na /pizze

  pizze.value = await getPizze()
  console.log('Dohvaćene pizze:', pizze.value)
})


// Podaci dolaze s Express backenda
const pizze = ref([])
const loading = ref(true)
const error = ref('')

// Odabrana veličina za svaku pizzu
const odabranaVelicina = ref({})

// Količine pizza po veličini
const kolicine = ref({})


const porukaNarudzbe = ref('')
const uspjesnaNarudzba = ref(false)


// Jedinstveni ključ za pizzu i veličinu
function kljuc(pizza, velicina) {
  return `${pizza.id}-${velicina}`
}

// Količina određene veličine pizze
function getKolicina(pizza, velicina) {
  return kolicine.value[kljuc(pizza, velicina)] ?? 0
}

// Ukupna količina svih veličina jedne pizze
function kolicinaPizze(pizza) {
  return Object.keys(pizza.cijene ?? {}).reduce(
    (ukupno, velicina) =>
      ukupno + getKolicina(pizza, velicina),
    0
  )
}

// Povećavanje količine
function povecaj(pizza) {
  const velicina = odabranaVelicina.value[pizza.id]
  if (!velicina) return

  const key = kljuc(pizza, velicina)
  kolicine.value[key] = (kolicine.value[key] ?? 0) + 1
}

// Smanjivanje količine
function smanji(pizza) {
  const velicina = odabranaVelicina.value[pizza.id]
  if (!velicina) return

  const key = kljuc(pizza, velicina)

  if (getKolicina(pizza, velicina) > 0) {
    kolicine.value[key]--
  }
}

// Sve stavke u košarici
const stavkeNarudzbe = computed(() =>
  pizze.value.flatMap(pizza =>
    Object.entries(pizza.cijene ?? {}).map(
      ([velicina, cijena]) => ({
        id: pizza.id,
        naziv: pizza.naziv,
        velicina,
        cijena: Number(cijena),
        kolicina: getKolicina(pizza, velicina)
      })
    )
  ).filter(stavka => stavka.kolicina > 0)
)

// Ukupna količina
const ukupnaKolicina = computed(() =>
  stavkeNarudzbe.value.reduce(
    (ukupno, stavka) => ukupno + stavka.kolicina,
    0
  )
)

// Ukupna cijena
const ukupnaCijena = computed(() =>
  stavkeNarudzbe.value.reduce(
    (ukupno, stavka) =>
      ukupno + stavka.cijena * stavka.kolicina,
    0
  )
)


// Očisti narudžbu
function ocistiNarudzbu() {
  kolicine.value = {}
}

function obrisiStavku(stavka) {
  const key = kljuc(stavka, stavka.velicina)
  delete kolicine.value[key]
}

const nastaviNarudzbu = async (narudzba) => {
  try {
    const response = await postNarudzba(narudzba)

    porukaNarudzbe.value = response.message
    uspjesnaNarudzba.value = true

    ocistiNarudzbu()

  } catch (error) {
    console.error('Greška pri slanju narudžbe:', error)

    if (error.response) {
      porukaNarudzbe.value = error.response.data.message
    } else {
      porukaNarudzbe.value = 'Greška u povezivanju'
    }

    uspjesnaNarudzba.value = false
  }
}


</script>


<template>
  <div class="min-h-screen bg-[#faf8f5] text-slate-900">
    <Header />

    <main class="mx-auto max-w-7xl px-5 py-10">

      <!-- Naslov -->
      <div class="mb-9">
        <span class="text-sm font-bold uppercase tracking-widest text-orange-500">
          Naš meni
        </span>

        <h2 class="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Odaberi svoju pizzu
        </h2>

        <p class="mt-3 text-slate-500">
          Odaberi omiljene pizze, veličinu i količinu koju želiš naručiti.
        </p>
      </div>

      <!-- Učitavanje i greške -->
      <p v-if="loading" class="mb-6 text-slate-500">
        Učitavanje pizza...
      </p>

      <p v-if="error" class="mb-6 text-red-500">
        {{ error }}
      </p>

      <div class="mb-8">

        <!-- Pizza kartice -->
        <section class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <PizzaCard
            v-for="pizza in pizze"
            :key="pizza.id"
            :pizza="pizza"
            v-model:velicina="odabranaVelicina[pizza.id]"
            :kolicina="getKolicina(pizza, odabranaVelicina[pizza.id])"
            :ukupnaKolicina="kolicinaPizze(pizza)"
            @povecaj="povecaj(pizza)"
            @smanji="smanji(pizza)"
          />

          <p v-if="!loading && !error && pizze.length === 0" class="text-slate-500">
            Trenutno nema dostupnih pizza.
          </p>

        </section>

      </div>

      <!-- Narudžba -->
      <Footer
        :stavkeNarudzbe="stavkeNarudzbe"
        :ukupnaKolicina="ukupnaKolicina"
        :ukupnaCijena="ukupnaCijena"
        :porukaNarudzbe="porukaNarudzbe"
        :uspjesnaNarudzba="uspjesnaNarudzba"
        @ocistiNarudzbu="ocistiNarudzbu"
        @nastaviNarudzbu="nastaviNarudzbu"
        @obrisiStavku="obrisiStavku"
      />

    </main>
  </div>
</template>

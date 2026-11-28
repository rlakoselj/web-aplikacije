
let pizze = [
  {
    id: 1,
    naziv: "Margherita",
    sastojci: ["rajčica", "sir"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/e6e31c62-a4e4-11ea-9a08-0a5864782011_destino_full_resolution_2.jpeg",
    cijene: { mala: 7.3, srednja: 9.2, jumbo: 16.2 }
  },
  {
    id: 2,
    naziv: "Napolitana",
    sastojci: ["rajčica", "sir", "slani inćuni", "kapari"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/e2af8596-4087-11ec-9702-f21d3071b496_wolt_destino_reshoot_05.11.2021._product_82.jpeg",
    cijene: { mala: 8.2, srednja: 10.7, jumbo: 19.1 }
  },
  {
    id: 3,
    naziv: "Funghi",
    sastojci: ["rajčica", "sir", "gljive"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/1f5c5e40-4085-11ec-a4f1-e2040cab288a_wolt_destino_reshoot_05.11.2021._product_24.jpeg",
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 }
  },
  {
    id: 4,
    naziv: "Šunka",
    sastojci: ["rajčica", "sir", "šunka"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/001b40ee-4087-11ec-81f8-0e1c5d4207e9_wolt_destino_reshoot_05.11.2021._product_58.jpeg",
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 }
  },
  {
    id: 5,
    naziv: "Poli",
    sastojci: ["rajčica", "sir", "pureća/pileća šunka"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/001b40ee-4087-11ec-81f8-0e1c5d4207e9_wolt_destino_reshoot_05.11.2021._product_58.jpeg",
    cijene: { mala: 7.7, srednja: 9.7, jumbo: 17.7 }
  },
  {
    id: 6,
    naziv: "Capricciosa",
    sastojci: ["rajčica", "sir", "gljive", "šunka"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/7ca63b9e-a4e5-11ea-831e-0a58646d7a0e_destino_full_resolution_12.jpeg",
    cijene: { mala: 7.9, srednja: 9.9, jumbo: 18.0 }
  },
  {
    id: 7,
    naziv: "Salami",
    sastojci: ["rajčica", "sir", "salamin"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/dc230e6c-4089-11ec-a15d-da68d53357a2_wolt_destino_reshoot_05.11.2021._product_70__1_.jpeg",
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 }
  },
  {
    id: 8,
    naziv: "Vegetarijana",
    sastojci: ["rajčica", "sir", "gljive", "povrće razno"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/24193ff6-4086-11ec-b54a-16b3460e2ebb_wolt_destino_reshoot_05.11.2021._product_36.jpeg",
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 }
  },
  {
    id: 9,
    naziv: "Quattro Formaggi",
    sastojci: ["rajčica", "četiri vrste sira"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/0b26a93e-4086-11ec-b9d6-068a301b20bb_wolt_destino_reshoot_05.11.2021._product_34.jpeg",
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 19.2 }
  },
  {
    id: 10,
    naziv: "Sette Formaggi",
    sastojci: ["rajčica", "sedam sireva"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/0b26a93e-4086-11ec-b9d6-068a301b20bb_wolt_destino_reshoot_05.11.2021._product_34.jpeg",
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 }
  },
  {
    id: 11,
    naziv: "Quattro Stagioni-Mix",
    sastojci: ["rajčica", "sir", "gljive", "šunka", "tunjevina", "artičoki"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/a3ba21ae-a4e6-11ea-928a-0a586477da1a_destino_full_resolution_49.jpeg",
    cijene: { mala: 9.2, srednja: 12.7, jumbo: 21.7 }
  },
  {
    id: 12,
    naziv: "Al Tonno",
    sastojci: ["rajčica", "sir", "tunjevina"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/917eb41a-a4e5-11ea-a81f-0a5864736951_destino_full_resolution_14.jpeg",
    cijene: { mala: 8.7, srednja: 11.7, jumbo: 21.9 }
  },
  {
    id: 13,
    naziv: "Frutti di Mare",
    sastojci: ["rajčica", "sir", "plodovi mora", "slani inćuni"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/01246848-4088-11ec-b581-7ea5e8b31ec4_wolt_destino_reshoot_05.11.2021._product_86.jpeg",
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 }
  },
  {
    id: 14,
    naziv: "Fantasia",
    sastojci: ["rajčica", "sir", "gljive", "šunka", "paprika", "panceta", "vrhnje"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/d140c6f8-4087-11ec-8b22-eabc4215ec69_wolt_destino_reshoot_05.11.2021._product_80.jpeg",
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 }
  },
  {
    id: 15,
    naziv: "Mozzarella i Rukola",
    sastojci: ["rajčica", "sir", "mozzarella", "rukola", "cherry rajčica"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/162a3b40-a4e5-11ea-b7ee-0a5864782706_destino_full_resolution_4.jpeg",
    cijene: { mala: 9.9, srednja: 13.7, jumbo: 23.8 }
  },
  {
    id: 16,
    naziv: "Istriana",
    sastojci: ["rajčica", "sir", "ombolo", "kobasice", "masline"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/646f8d1e-a4e5-11ea-9279-0a586472db6d_destino_full_resolution_8.jpeg",
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 }
  },
  {
    id: 17,
    naziv: "Pršut",
    sastojci: ["rajčica", "mozzarella", "skuta", "pršut"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/b94b45fc-a4e6-11ea-b6f6-0a586472db6d_destino_full_resolution_51.jpeg",
    cijene: { mala: 10.4, srednja: 13.7, jumbo: 23.7 }
  },
  {
    id: 18,
    naziv: "Contadina",
    sastojci: ["rajčica", "sir", "gljive", "panceta", "luk", "češnjak"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/24e6ea94-4088-11ec-adf6-1edf44b887fb_wolt_destino_reshoot_05.11.2021._product_88.jpeg",
    cijene: { mala: 9.4, srednja: 12.7, jumbo: 22.2 }
  },
  {
    id: 19,
    naziv: "Pepperone",
    sastojci: ["rajčica", "sir", "feferoni ljuti", "kulen"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/dc230e6c-4089-11ec-a15d-da68d53357a2_wolt_destino_reshoot_05.11.2021._product_70__1_.jpeg",
    cijene: { mala: 9.5, srednja: 12.8, jumbo: 22.2 }
  },
  {
    id: 20,
    naziv: "Slavonska",
    sastojci: ["rajčica", "sir", "kulen", "panceta", "feferoni ljuti", "paprika"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/bba2ad2a-4087-11ec-98e2-d673d34b097e_wolt_destino_reshoot_05.11.2021._product_78.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 }
  },
  {
    id: 21,
    naziv: "Kebab Pizza",
    sastojci: ["rajčica", "sir", "junetina", "zelena salata", "jogurt dressing", "luk", "cherry rajčica"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/66080d6a-4087-11ec-ad21-da68d53357a2_wolt_destino_reshoot_05.11.2021._product_70.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 }
  },
  {
    id: 22,
    naziv: "Kukuriku",
    sastojci: ["rajčica", "sir", "piletina", "cherry rajčica", "krastavci", "jogurt dressing"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/139c837e-4084-11ec-870a-5ad1e21d3d7b_wolt_destino_reshoot_05.11.2021._product_4.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 }
  },
  {
    id: 23,
    naziv: "Caprese",
    sastojci: ["rajčica", "mozzarella", "cherry rajčica", "bosiljak"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/693a2ff2-4084-11ec-85e4-b6cbcfd1666a_wolt_destino_reshoot_05.11.2021._product_8.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 }
  },
  {
    id: 24,
    naziv: "Hawai",
    sastojci: ["rajčica", "sir", "šunka", "ananas"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/001b40ee-4087-11ec-81f8-0e1c5d4207e9_wolt_destino_reshoot_05.11.2021._product_58.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 22.9 }
  },
  {
    id: 25,
    naziv: "Tivoli",
    sastojci: ["rajčica", "sir", "gljive", "ombolo", "češnjak", "kukuruz", "kobasice"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/646f8d1e-a4e5-11ea-9279-0a586472db6d_destino_full_resolution_8.jpeg",
    cijene: { mala: 11.5, srednja: 11.5, jumbo: 24.7 }
  },
  {
    id: 26,
    naziv: "Bufalina",
    sastojci: ["rajčica", "mozzarella di bufala", "bosiljak"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/e6e31c62-a4e4-11ea-9a08-0a5864782011_destino_full_resolution_2.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 }
  },
  {
    id: 27,
    naziv: "Mexicana",
    sastojci: ["rajčica", "sir", "mljeveno juneće meso", "luk", "kukuruz", "paprika", "grah", "chili"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/66080d6a-4087-11ec-ad21-da68d53357a2_wolt_destino_reshoot_05.11.2021._product_70.jpeg",
    cijene: { mala: 9.9, srednja: 13.2, jumbo: 23.7 }
  },
  {
    id: 28,
    naziv: "Bijela a la Chef",
    sastojci: ["vrhnje", "mozzarella di bufala", "piletina", "poriluk", "grana padano"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/4e36773c-4085-11ec-a027-7a832c812a90_wolt_destino_reshoot_05.11.2021._product_28.jpeg",
    cijene: { mala: 10.9, srednja: 14.2, jumbo: 23.7 }
  },
  {
    id: 29,
    naziv: "Losos Pizza",
    sastojci: ["rajčica", "skuta", "mozzarella di bufala", "luk", "losos", "kapari"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/d38b28ba-a4e6-11ea-a411-0a586473dd6b_destino_full_resolution_53.jpeg",
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 25.7 }
  },
  {
    id: 30,
    naziv: "Pizzburger",
    sastojci: ["rajčica", "sir", "mljeveno juneće meso 240 g", "zelena salata", "cherry rajčica"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/b80d981c-a4e5-11ea-81b2-0a586478470a_destino_full_resolution_18.jpeg",
    cijene: { mala: null, srednja: 15.9, jumbo: null }
  },
  {
    id: 31,
    naziv: "Chicken Burger Pizza",
    sastojci: ["rajčica", "sir", "piletina", "cherry rajčica", "zelena salata"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/139c837e-4084-11ec-870a-5ad1e21d3d7b_wolt_destino_reshoot_05.11.2021._product_4.jpeg",
    cijene: { mala: null, srednja: 15.9, jumbo: null }
  },
  {
    id: 32,
    naziv: "Pistacchio Mortadella",
    sastojci: ["pesto genovese", "mozzarella", "mozzarella di bufala", "mortadella", "pistacchio", "masline", "bosiljak"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/693a2ff2-4084-11ec-85e4-b6cbcfd1666a_wolt_destino_reshoot_05.11.2021._product_8.jpeg",
    cijene: { mala: 11.5, srednja: 14.7, jumbo: 24.7 }
  },
  {
    id: 33,
    naziv: "Pizza Burrata",
    sastojci: ["rajčica", "mozzarella", "burrata", "rukola", "pršut", "masline"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/ecfd4338-4084-11ec-84df-5ad1e21d3d7b_wolt_destino_reshoot_05.11.2021._product_18__1_.jpeg",
    cijene: { mala: 12.2, srednja: 15.7, jumbo: null }
  },
  {
    id: 34,
    naziv: "Nutella",
    sastojci: ["nutella", "lješnjaci"],
    image_url: "https://imageproxy.wolt.com/menu/menu-images/5e73770cd984fcf46de92319/a0b34658-a4bd-11ea-af3d-0a5864775f19_destino_full_resolution_22.jpeg",
    cijene: { mala: 8.4, srednja: 10.9, jumbo: null }
  }
];

export default pizze;

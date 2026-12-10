
import express from "express";
import fs from "fs/promises";

// import pizze from "../data/pizze.js";

const router = express.Router();


router.get("/", async (req, res) => {
  // query parametar
  let query_naziv = req.query.naziv;
  let query_sort = req.query.sort;
  let query_sort_vrijednosti = ["asc", "desc"]

  console.log(`Query param poslan: ${query_naziv}, tip: ${typeof query_naziv}`);
  console.log(`Query param poslan: ${query_sort}, tip: ${typeof query_sort}`);

  if (query_sort && !query_sort_vrijednosti.includes(query_sort)){
    return res.status(400).json({message: `Sort parametar možež biti samo ${query_sort_vrijednosti.join(", ")}`})
  }


  try {
    let pizze = await fs.readFile("./data/pizze.json", "utf-8");
    pizze = JSON.parse(pizze); // pretvaram JSON u JS
    // funkcija .map(); vraća novo polje, ali samo određene ključeve/vrijednosti koje nas zanimaju
    // mapiram klasično polje u polje stringova (naziva pizza)

    let nazivi_pizza = pizze.map((pizza) => pizza.naziv);
    console.log("Nazivi pizza: ", nazivi_pizza);

    if (pizze && pizze.length > 0) {
      console.log("Podaci o pizzama uspješno pročitani");
    }

    if (query_naziv) {
      // .find() vraća prvi element koji zadovoljava uvjet

      if (!nazivi_pizza.includes(query_naziv)) {
        return res
          .status(400)
          .json({ message: "Pizza s tim nazivom ne postoji!" });
      }

      let pronadena_pizza = pizze.find(
        (pizza) =>
          pizza.naziv.toLocaleLowerCase() === query_naziv.toLocaleLowerCase(),
      );
      console.log(typeof pronadena_pizza); // object
      return res.status(200).json(pronadena_pizza);
    }

    if (Boolean(query_sort)){
        if (query_sort == "asc"){
            pizze.sort((a,b) => a.naziv.localeCompare(b.naziv))
        }
        if (query_sort == "desc"){
            pizze.sort((a,b) => b.naziv.localeCompare(a.naziv))
        }
    }

    return res.status(200).json(pizze);
  } catch (greskica) {
    if (greskica) {
      console.error("Greška prilikom čitanja datoteke pizze.json: ", greskica);
    }


    return res
      .status(500)
      .json({ message: "Ups nešto je pošlo po zlu!", error: greskica });
  }
});

// funkcija filter - filtira, find - prvi ki zaovolji uvjet, ako su vrijednosti unokane može se pretraživati
// ,includes - dali sadrži nešto;je li neka virjesnot sadržana u polju;tornijeva trueili false, indexOf. - unutar polja koji je index
//  map - po temo ćemo mjenat polje, some - dali baren jedan elemn zadovoljava logički uvjet , every - svaku vriejdnost upolju dali zadovoljava neki logički uvjet
// Object.keys - izvlači ključeve, object.values - vriejsnoti,  
// METODE - get post delete

/* router.get("/", (req, res)=>{
    console.log("pozvana ej GET motoda na /pizze endpointu")
    res.status(200).json(pizze);
}) */

router.get("/:naziv", async (req, res) => {
    try {
        let pizze = await fs.readFile("./data/pizze.json", "utf-8");
        pizze = JSON.parse(pizze);

        let naziv_param = req.params.naziv;

        if (!isNaN(naziv_param)) {
            return res.status(400).json({
                message: "Naziv pizze mora biti string"
            });
        }

        let pizza = pizze.find(
            (p) => p.naziv.toLowerCase() == naziv_param.toLowerCase()
        );

        if (!pizza) {
            return res.status(404).json({
                message: "Tražena pizza ne postoji"
            });
        }

        return res.status(200).json(pizza);

    } catch (greskica) {
        console.error("Greška prilikom čitanja", greskica);

        return res.status(500).json({
            message: "Greška prilikom čitanja",
            error: greskica.message
        });
    }
});


router.post("/", async (req, res) => {
  try {
    let pizze = await fs.readFile("./data/pizze.json", "utf-8");
    let pizze_js = JSON.parse(pizze);

    let nova_pizza = req.body;

    let pizza_postoji = pizze_js.find(
      (pizza) =>
        pizza.naziv.toLowerCase() == nova_pizza.naziv.toLowerCase()
    );

    if (pizza_postoji) {
      return res.status(409).json({message: "Pizza već postoji"});
    }

    let novi_id = pizze_js.at(-1).id + 1;
    nova_pizza.id = novi_id;

    pizze_js.push(nova_pizza);

    await fs.writeFile("./data/pizze.json", JSON.stringify(pizze_js, null, 2));

    return res.status(201).json({message: "Pizza je dodana"});

  } catch (greskica) {
    console.error(greskica);
    return res.status(500).json({message: "Greška prilikom dodavanja pizze"});
  }
});

export default router;

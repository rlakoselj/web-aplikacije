
import express from "express";
import fs from "fs/promises";

// import pizze from "../data/pizze.js";

const router = express.Router();


router.get("/", async (req, res) => {
    try {
        let pizze = await fs.readFile("./data/pizze.json", "utf-8");
        let pizze_js = JSON.parse(pizze);

        console.log("Dohvaćene pizze:", pizze_js);

        // JSON.parse pretvara JSON u JS
        // JSON.stringify pretvara JS u JSON

        return res.status(200).json(pizze_js);

    } catch (greskica) {
        if (greskica) {
            console.error("Greška prilikom čitanja", greskica);

            return res.status(500).json({
                message: "Greška prilikom čitanja",
                error: greskica.message
            });
        }
    }
});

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

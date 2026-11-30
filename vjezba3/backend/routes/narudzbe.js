import express from "express";
const router = express.Router();

let narudzbe = [
    {id: 1, pizza: "Margerita", kolicina: 2, cijena: 13.0 },
    {id: 2, pizza: "kapričoza", kolicina: 2, cijena: 13.0 }
]

// GET /narudzbe
router.get("/", (req, res)=> {
    if (narudzbe.length == 0) {
        return res.status(404).json({message: "nema narudzbi"})
    }
    return res.status(200).json(narudzbe);
})

// GET /narudzbe/:id
router.get("/:id", (req, res)=>{
    const id_param = req.params.id;
    let trazena_narudzba = narudzbe.find((narudzba) => narudzba.id ==id_param);
    if (!trazena_narudzba){
        return res.status(404).json({message: "trazena narudzba ne postoji"})
    }
    return res.status(200).json(trazena_narudzba)
})

//POST /narudzbe
router.post("/", (req, res) => {
    let nova_narudzba = req.body;

    if (!nova_narudzba.prezime || !nova_narudzba.adresa || !nova_narudzba.telefon) {
        return res.status(400).json({message: "Nisu uneseni svi podaci"});
    }

    if (!nova_narudzba.stavke || nova_narudzba.stavke.length == 0) {
        return res.status(400).json({message: "Košarica je prazna"});
    }

    let novi_id = narudzbe.at(-1).id + 1;
    nova_narudzba.id = novi_id;
    narudzbe.push(nova_narudzba);

    return res.status(201).json({message: "Narudžba je uspješno poslana"});
});

export default router;

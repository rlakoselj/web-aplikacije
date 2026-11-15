import express from "express";

const router = express.Router();



let nekretnine = [
    {
        id: 1,
        naziv: "Stan u Pazinu",
        opis: "Mali stan",
        cijena: 100000,
        lokacija: "Pazin",
        brojSoba: 2,
        povrsina: 50
    },
    {
        id: 2,
        naziv: "Kuca u Puli",
        opis: "Kuca s vrtom",
        cijena: 200000,
        lokacija: "Pula",
        brojSoba: 3,
        povrsina: 100
    }
];



router.get("/", (req, res) => {
    console.log("Pozvana je GET metoda na /nekretnine endpointu");
    res.status(200).json(nekretnine);
});

router.get("/:id", (req, res) => {
    let id_param = req.params.id;
    if (!Number.isInteger(Number(id_param)) || Number(id_param) <= 0) {
        return res.status(400).json({message: "ID mora biti pozitivan cijeli broj"});
    }

    let nekretnina = nekretnine.find(
        (n) => n.id === Number(id_param)
    );
    if (!nekretnina) {
        return res.status(404).json({message: "Trazena nekretnina ne postoji"});
    }
    return res.status(200).json(nekretnina);
});


router.post("/", (req, res) => {
    let nova_nekretnina = req.body;

    if (!nova_nekretnina || nova_nekretnina.naziv == null || nova_nekretnina.opis == null ||
        nova_nekretnina.cijena == null || nova_nekretnina.lokacija == null ||
        nova_nekretnina.brojSoba == null || nova_nekretnina.povrsina == null) {

        return res.status(400).json({message: "Nisu poslani svi podaci"});
    }

    if (typeof nova_nekretnina.naziv !== "string" ||
        !nova_nekretnina.naziv.trim() ||
        typeof nova_nekretnina.opis !== "string" ||
        !nova_nekretnina.opis.trim() ||
        typeof nova_nekretnina.lokacija !== "string" ||
        !nova_nekretnina.lokacija.trim()) {

        return res.status(400).json({message: "Naziv, opis i lokacija moraju bit tekst"});
    }


    if (typeof nova_nekretnina.cijena !== "number" ||
        !Number.isFinite(nova_nekretnina.cijena) ||
        nova_nekretnina.cijena < 0 ||
        !Number.isInteger(nova_nekretnina.brojSoba) ||
        nova_nekretnina.brojSoba < 0 ||
        typeof nova_nekretnina.povrsina !== "number" ||
        !Number.isFinite(nova_nekretnina.povrsina) ||
        nova_nekretnina.povrsina <= 0) {

        return res.status(400).json({message: "Neispravna cijena, broj soba ili povrsina"});
    }

    let novi_id = nekretnine.at(-1).id + 1;
    nova_nekretnina.id = novi_id;
    nekretnine.push(nova_nekretnina);
    return res.status(201).json({message: "Nekretnina je dodana"});
});


router.put("/:id", (req, res) => {
    let id_param = Number(req.params.id);

    if (!Number.isInteger(id_param) || id_param <= 0) {
        return res.status(400).json({message: "Neispravan ID"});
    }

    let nekretnina = nekretnine.find(
        (n) => n.id === id_param
    );

    if (!nekretnina) {
        return res.status(404).json({message: "Nekretnina ne postoji"});
    }

    let podaci = req.body;

    if (!podaci || podaci.naziv == null || podaci.opis == null ||
        podaci.cijena == null || podaci.lokacija == null ||
        podaci.brojSoba == null || podaci.povrsina == null) {
        return res.status(400).json({message: "Nisu poslani svi podaci"});
    }

    if (typeof podaci.naziv !== "string" || !podaci.naziv.trim() ||
        typeof podaci.opis !== "string" || !podaci.opis.trim() ||
        typeof podaci.lokacija !== "string" || !podaci.lokacija.trim() ||
        typeof podaci.cijena !== "number" || podaci.cijena < 0 ||
        !Number.isInteger(podaci.brojSoba) || podaci.brojSoba < 0 ||
        typeof podaci.povrsina !== "number" || podaci.povrsina <= 0) {
        return res.status(400).json({message: "Neispravni podaci"});
    }

    nekretnina.naziv = podaci.naziv;
    nekretnina.opis = podaci.opis;
    nekretnina.cijena = podaci.cijena;
    nekretnina.lokacija = podaci.lokacija;
    nekretnina.brojSoba = podaci.brojSoba;
    nekretnina.povrsina = podaci.povrsina;

    return res.status(200).json({message: "Nekretnina je azurirana"});
});




router.patch("/:id", (req, res) => {
    let id_param = Number(req.params.id);

    if (!Number.isInteger(id_param) || id_param <= 0) {
        return res.status(400).json({message: "Neispravan ID"});
    }

    let nekretnina = nekretnine.find(
        (n) => n.id === id_param
    );

    if (!nekretnina) {
        return res.status(404).json({message: "Nekretnina ne postoji"});
    }

    let podaci = req.body;

    if (!podaci || typeof podaci !== "object" ||
        Array.isArray(podaci) || Object.keys(podaci).length === 0) {
        return res.status(400).json({message: "Nisu poslani podaci"});
    }
    if ((podaci.naziv !== undefined && (typeof podaci.naziv !== "string" || !podaci.naziv.trim())) ||
        (podaci.opis !== undefined && (typeof podaci.opis !== "string" || !podaci.opis.trim())) ||
        (podaci.lokacija !== undefined && (typeof podaci.lokacija !== "string" || !podaci.lokacija.trim()))) {

        return res.status(400).json({message: "Neispravni tekstualni podaci"});
    }


    if ((podaci.cijena !== undefined &&
        (typeof podaci.cijena !== "number" || !Number.isFinite(podaci.cijena) || podaci.cijena < 0)) ||
        (podaci.brojSoba !== undefined && (!Number.isInteger(podaci.brojSoba) || podaci.brojSoba < 0)) ||
        (podaci.povrsina !== undefined &&
        (typeof podaci.povrsina !== "number" || !Number.isFinite(podaci.povrsina) || podaci.povrsina <= 0))) {

        return res.status(400).json({message: "Neispravni brojcani podaci"});
    }

    let dozvoljenaPolja = ["naziv", "opis", "cijena", "lokacija", "brojSoba", "povrsina"];

    for (let polje of Object.keys(podaci)) {
        if (!dozvoljenaPolja.includes(polje)) {
            return res.status(400).json({message: "Nepoznato polje"});
        }
    }

    if (podaci.naziv !== undefined) nekretnina.naziv = podaci.naziv;
    if (podaci.opis !== undefined) nekretnina.opis = podaci.opis;
    if (podaci.cijena !== undefined) nekretnina.cijena = podaci.cijena;
    if (podaci.lokacija !== undefined) nekretnina.lokacija = podaci.lokacija;
    if (podaci.brojSoba !== undefined) nekretnina.brojSoba = podaci.brojSoba;
    if (podaci.povrsina !== undefined) nekretnina.povrsina = podaci.povrsina;

    return res.status(200).json({message: "Nekretnina je djelomicno azurirana"});
});




router.delete("/:id", (req, res) => {
    let id_param = Number(req.params.id);

    if (!Number.isInteger(id_param) || id_param <= 0) {
        return res.status(400).json({message: "Neispravan ID"});
    }

    let nekretnina = nekretnine.find(
        (n) => n.id === id_param
    );

    if (!nekretnina) {
        return res.status(404).json({message: "Nekretnina ne postoji"});
    }

    let index = nekretnine.indexOf(nekretnina);
    nekretnine.splice(index, 1);

    return res.status(200).json({message: "Nekretnina je obrisana"});
});


export { nekretnine };

export default router;

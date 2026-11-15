import express from "express";
import { nekretnine } from "./nekretnine.js";

const router = express.Router();

let ponude = [];

router.post("/", (req, res) => {
    let nova_ponuda = req.body;

    // Provjera jesu li poslani svi podaci
    if (!nova_ponuda || nova_ponuda.idNekretnine == null ||
        nova_ponuda.ime == null || nova_ponuda.prezime == null ||
        nova_ponuda.ponudenaCijena == null ||
        nova_ponuda.brojTelefona == null) {

        return res.status(400).json({message: "Nisu poslani svi podaci"});
    }

    // Provjera ID-a nekretnine
    if (!Number.isInteger(nova_ponuda.idNekretnine) ||
        nova_ponuda.idNekretnine <= 0) {
        return res.status(400).json({message: "Neispravan ID nekretnine"});
    }

    // Provjera postoji li nekretnina
    let nekretnina = nekretnine.find(
        (n) => n.id === nova_ponuda.idNekretnine
    );

    if (!nekretnina) {
        return res.status(404).json({message: "Nekretnina ne postoji"});
    }

    // Provjera podataka kupca
    if (typeof nova_ponuda.ime !== "string" ||
        !nova_ponuda.ime.trim() ||
        typeof nova_ponuda.prezime !== "string" ||
        !nova_ponuda.prezime.trim() ||
        typeof nova_ponuda.brojTelefona !== "string" ||
        !nova_ponuda.brojTelefona.trim()) {

        return res.status(400).json({message: "Neispravni podaci kupca"});
    }

    // Provjera ponudene cijene
    if (typeof nova_ponuda.ponudenaCijena !== "number" ||
        !Number.isFinite(nova_ponuda.ponudenaCijena) ||
        nova_ponuda.ponudenaCijena < 0) {

        return res.status(400).json({message: "Neispravna ponudena cijena"});
    }

    // Dodavanje ponude
    let novi_id = 1;

    if (ponude.length > 0) {
        novi_id = ponude.at(-1).id + 1;
    }

    nova_ponuda.id = novi_id;
    ponude.push(nova_ponuda);

    return res.status(201).json({message: "Ponuda je poslana"});
});

export default router;

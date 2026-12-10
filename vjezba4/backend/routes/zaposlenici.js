import express from "express";
import fs from "fs/promises";

const router = express.Router();

router.get("/", async (req, res) => {
    let query_sort = req.query.sortiraj_po_godinama;
    let query_sort_vrijednosti = ["asc", "desc"];
    let query_pozicija = req.query.pozicija;
    let query_min = req.query.godine_staža_min;
    let query_max = req.query.godine_staža_max;

    if (query_sort !== undefined && !query_sort_vrijednosti.includes(query_sort)) {
        return res.status(400).json({
            message: `sort parametar može biti samo ${query_sort_vrijednosti.join(", ")}`
        });
    }
    if (query_pozicija !== undefined && 
        (typeof query_pozicija != "string" || !query_pozicija.trim())) {
        return res.status(400).json({ message: "pozicija mora biti string!" });
    }
    if (query_min !== undefined && 
        (typeof query_min != "string" || !query_min.trim() || !isFinite(query_min) || Number(query_min) < 0)) {
        return res.status(400).json({ message: "minimalne godine staža moraju biti broj!" });
    }
    if (query_max !== undefined && 
        (typeof query_max != "string" || !query_max.trim() || !isFinite(query_max) || Number(query_max) < 0)) {
        return res.status(400).json({ message: "maksimalne godine staža moraju biti broj!" });
    }

    if (query_min !== undefined && query_max !== undefined && Number(query_min) > Number(query_max)) {
        return res.status(400).json({ message: "minimalni staž ne može biti veći od maksimalnog!" });
    }

    try {
        let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
        zaposlenici = JSON.parse(zaposlenici);

        if (query_sort == "asc") {
            zaposlenici.sort((a, b) => a.godine_staža - b.godine_staža);
        }

        if (query_sort == "desc") {
            zaposlenici.sort((a, b) => b.godine_staža - a.godine_staža);
        }

        if (query_pozicija) {
            zaposlenici = zaposlenici.filter((z) => 
                z.pozicija.toLowerCase() == query_pozicija.trim().toLowerCase());
        }

        
        if (query_min !== undefined) {
            zaposlenici = zaposlenici.filter((z) => 
                z.godine_staža >= Number(query_min));
        }

        if (query_max !== undefined) {
            zaposlenici = zaposlenici.filter((z) => 
                z.godine_staža <= Number(query_max));
        }

        if (zaposlenici.length == 0) {
            return res.status(404).json({ message: "ni zaposlenika!" });
        }

        return res.status(200).json(zaposlenici);

    } catch (error) {
        return res.status(500).json({ message: "greska dohvata zaposlenika" });
    }
});




router.get("/:id", async (req, res) => {
  let id_param = Number(req.params.id);

  if (!Number.isInteger(id_param) || id_param <= 0) {
    return res.status(400).json({ message: "ID mora biti pozitivan broj" });
  }

  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici);

    let zaposlenik = zaposlenici.find((z) => z.id == id_param);
    if (!zaposlenik) {
      return res.status(404).json({ message: "zaposlenik nije pronaden" });
    }
    return res.status(200).json(zaposlenik);
  } catch (error) {
    return res.status(500).json({ message: "geskka prilikom dohvata zaposlenika" });
  }
});



router.post("/", async (req, res) => {
  let novi_zaposlenik = req.body;

  // Provjera jesu li svi podaci poslani
  if (!novi_zaposlenik || !novi_zaposlenik.ime ||
      !novi_zaposlenik.prezime ||
      novi_zaposlenik.godine_staža == null ||
      !novi_zaposlenik.pozicija) {
    return res.status(400).json({ message: "svi podaci moraju biti poslani" });
  }

  if (typeof novi_zaposlenik.ime != "string" ||
      typeof novi_zaposlenik.prezime != "string" ||
      typeof novi_zaposlenik.pozicija != "string") {
    return res.status(400).json({ message: "moraju biti stringovi" });
  }

  if (!novi_zaposlenik.ime.trim() ||
      !novi_zaposlenik.prezime.trim() ||
      !novi_zaposlenik.pozicija.trim()) {
    return res.status(400).json({ message: "podaci ne smiju biti prazni" });
  }

  if (typeof novi_zaposlenik.godine_staža != "number" ||
      novi_zaposlenik.godine_staža < 0) {
    return res.status(400).json({ message: "godine staza moraju biti pozitivan broj ili nula" });
  }

  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici);

    let novi_id = 1;

    if (zaposlenici.length > 0) {
      novi_id = zaposlenici.at(-1).id + 1;
    }
    novi_zaposlenik.id = novi_id;
    zaposlenici.push(novi_zaposlenik);

    await fs.writeFile("./data/zaposlenici.json", JSON.stringify(zaposlenici, null, 2));
    return res.status(201).json(novi_zaposlenik);
  } catch (error) {
    return res.status(500).json({ message: "greska prilikom dodavanja zaposlenika!" });
  }
});

router.post("/", async (req, res) => {
  let novi_zaposlenik = req.body;

  if (!novi_zaposlenik || !novi_zaposlenik.ime ||
      !novi_zaposlenik.prezime ||
      novi_zaposlenik.godine_staža == null ||
      !novi_zaposlenik.pozicija) {
    return res.status(400).json({ message: "nisu poslani svi podaci!" });
  }

  if (typeof novi_zaposlenik.ime != "string" ||
      typeof novi_zaposlenik.prezime != "string" ||
      typeof novi_zaposlenik.pozicija != "string") {
    return res.status(400).json({ message: "ime, prezime i pozicija moraju biti stringovi!" });
  }

  if (!novi_zaposlenik.ime.trim() ||
      !novi_zaposlenik.prezime.trim() ||
      !novi_zaposlenik.pozicija.trim()) {
    return res.status(400).json({ message: "podaci ne smiju biti prazni!" });
  }

  if (typeof novi_zaposlenik.godine_staža != "number" ||
      !isFinite(novi_zaposlenik.godine_staža) ||
      novi_zaposlenik.godine_staža < 0) {
    return res.status(400).json({ message: "godine staža moraju biti nenegativan broj!" });
  }

  try {
    let zaposlenici = await fs.readFile("./data/zaposlenici.json", "utf-8");
    zaposlenici = JSON.parse(zaposlenici); // pretvaram JSON u JS

    let novi_id = 1;

    if (zaposlenici.length > 0) {
      novi_id = zaposlenici.at(-1).id + 1;
    }

    novi_zaposlenik.id = novi_id;
    zaposlenici.push(novi_zaposlenik);

    // pretvaram JS u JSON i spremam u datoteku
    await fs.writeFile("./data/zaposlenici.json", JSON.stringify(zaposlenici, null, 2));

    return res.status(201).json({ message: "zaposlenik dodan", zaposlenici: zaposlenici });

  } catch (greskica) {
    console.error("greska prilikom dodavanja zaposlenika: ", greskica);

    return res.status(500).json({ message: "nešto je pošlo po zlu", error: greskica });
  }
});

export default router;
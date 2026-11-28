import express from "express"
import pizzeRouter from "./routes/pizze.js"
import narudzbaRouter from "./routes/narudzbe.js"
import fs from 'fs/promises';

import cors from "cors";

const app = express();

//dozovlit rpomet sa bilo koje srtanice4
app.use(cors());
app.use(express.json());

app.use("/pizze", pizzeRouter);
app.use("/narudzbe", narudzbaRouter)


// naglašavam da je callback asinkroni
app.get("/harrypotter", async (req, res) => {
  try {
    // asinkroni dio koda koji može potrajati, ali i puknuti
    let pričica = await fs.readFile("./data/harrypotter.txt", "utf-8");
    console.log(pričica);
    return res.status(200).json({ message: pričica });
  } catch (e) {
    // ako pukne, moram to obraditi
    return res
      .status(500)
      .json({ message: "Ups, nešto je pošlo po zlu!", error: e });
  }
});

let PORT = 3001;

app.listen(PORT, () => {
    console.log(`Server jušto dela na ${PORT}`)
})
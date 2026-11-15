import express from "express";
import nekretnineRouter from "./routes/nekretnine.js";
import ponudeRouter from "./routes/ponude.js";

const app = express();

app.use(express.json());

let PORT = 8000;

app.get("/", (req, res) => {
    res.send("Dobrodosli u agenciju za nekretnine!");
});

app.use("/nekretnine", nekretnineRouter);
app.use("/ponude", ponudeRouter);

app.listen(PORT, () => {
    console.log(`Server jušto dela na portu ${PORT}`);
});

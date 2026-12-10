import express from "express";
import cors from "cors";
import zaposleniciRouter from "./routes/zaposlenici.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/zaposlenici", zaposleniciRouter);

let PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server radi na portu ${PORT}!`);
});
import express from "express";
import misRutas from "./routes/metodos.js";

// Iniciar el objeto
const app = express();
const PUERTO = process.env.PUERTO || 3000;

app.use("/api/metodos", misRutas);
app.set('view engine', 'ejs')

// Iniciar el puerto
app.listen(PUERTO, () => {
  console.log("El puerto está inicializado " + PUERTO)
})
import { Router } from "express";
const routes = Router();

// Realizar peticiones GET
routes.get("/", (req, res) => {
  
//código de la petición  
res.render('index');

});

export default routes
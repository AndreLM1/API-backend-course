import { Router } from "express"
import { moviesController } from "./../controllers/movies/moviesControllers.js"
import {validation} from "./../shared/middleware/shemaValidation/movieValidation.js"
import {movieSchemas} from "./../shared/validations/movieSchemas.js"


const router = new Router();

// Rota de buscar os filmes
router.get("/get", moviesController.get);

// Rota de cadastro dos filmes
router.post("/create", validation(movieSchemas), moviesController.post);


export {router};
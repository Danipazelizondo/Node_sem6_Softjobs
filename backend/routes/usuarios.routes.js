import express from "express";
import {
    crearUsuario,
    loginUsuario,
    obtenerUsuario,
} from "../controllers/usuarios.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { validarCredenciales } from "../middlewares/validarCredenciales.js";


const router = express.Router();

router.post("/", validarCredenciales, crearUsuario);
router.post("/login", validarCredenciales, loginUsuario);
router.get("/", verificarToken, obtenerUsuario);

export default router;
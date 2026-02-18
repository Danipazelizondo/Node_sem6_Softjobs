import pool from "../config.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const crearUsuario = async (req, res) => {
    try {
        const { email, password, rol, lenguage } = req.body;

        if (!email || !password || !rol || !lenguage) {
            return res.status(400).json({ error: "Faltan datos obligatorios" });
        }

        const passwordEncriptada = await bcrypt.hash(password, 10);

        const result = await pool.query(
            "INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4) RETURNING *",
            [email, passwordEncriptada, rol, lenguage]
        );

        res.json(result.rows[0]);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear usuario" });
    }
};

export const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email.trim() || !password?.trim()) {
            return res.status(400).json({ error: "Faltan credenciales" });
        }

        const result = await pool.query(
            "SELECT * FROM usuarios WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
        return res.status(401).json({ error: "Usuario no encontrado" });
        }

        const usuario = result.rows[0];

        const passwordValida = await bcrypt.compare(password, usuario.password);
        
        if (!passwordValida) {
            return res.status(401).json({ error: "Password incorrecta" });
        }
        
        const token = jwt.sign(
            { email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });

    } catch (error) {
        res.status(500).json({ error: "Error en login" });
    }
};

export const obtenerUsuario = async (req, res) => {
    try {
        res.json(req.usuario);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener usuario" });
    }
};

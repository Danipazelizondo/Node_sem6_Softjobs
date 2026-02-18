import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
    try {
        const Authorization = req.header("Authorization");

        if (!Authorization) {
            return res.status(401).json({ error: "Token no enviado" });
        }

        const token = Authorization.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = decoded;

        next();
    } catch (error) {
        res.status(401).json({ error: "Token inválido" });
    }
};
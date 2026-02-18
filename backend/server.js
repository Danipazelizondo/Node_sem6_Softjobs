import express from "express"
import cors from "cors"
import "dotenv/config"
import usuariosRoutes from "./routes/usuarios.routes.js";

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
    console.log(`⚠️ ${req.method} ${req.url}`);
    next();
});

app.get("/", (req, res) => {
    res.send("El Servidor despegó 🚀");
});

app.use("/usuarios", usuariosRoutes);

app.listen(PORT, () => {
    console.log(`🔥Servidor encendido http://localhost:${PORT}`)
})
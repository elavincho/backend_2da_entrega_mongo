
import express from "express";
import dotenv from "dotenv";
import { conectarDB } from "./config/db.js";
import homeRoutes from "./routes/homeRoutes.js";
import productosRoutes from "./routes/productoRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;


app.use(express.json()); // Middleware para JSON

// Middleware para formularios HTML
app.use(express.urlencoded({ extended: true }));


app.use(express.static("public"));// Archivos estáticos

// Motor de vistas Pug
app.set("view engine", "pug");
app.set("views", "./views");

app.use("/", homeRoutes);
app.use("/productos", productosRoutes);
try {
    await conectarDB();
}catch(error) {
    console.error("Error al iniciar:", error);
}
app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});
// import express from "express";
// import Producto from "../models/Producto.js";

// import {
//     obtenerProductosVista,
//     obtenerProductoPorId,
//     crearProducto,
//     actualizarProducto,
//     eliminarProducto,
// } from "../controllers/productoController.js";

// const router = express.Router();


// // Rutas CRUD
// router.get("/", obtenerProductosVista);
// router.get("/productos", async (req, res) => {
//     try {
//         const productos = await Producto.find(); // Busca todos los documentos de la colección
//         res.json(productos);
//     } catch (error) {
//         res.status(500).json({
//             mensaje: "Error al obtener productos"
//         });
//     }
// });
// router.get("/:id", obtenerProductoPorId);
// router.post("/", crearProducto);
// router.put("/:id", actualizarProducto);
// router.delete("/:id", eliminarProducto);


// export default router;

import express from 'express';
import productoController from '../controllers/productoController.js';

const router = express.Router();

// Rutas principales
router.get('/', productoController.listar);
router.get('/nuevo', productoController.nuevoForm);
router.post('/guardar', productoController.guardar);
router.get('/editar/:id', productoController.editarForm);
router.post('/actualizar/:id', productoController.actualizar);
router.post('/eliminar/:id', productoController.eliminar);

export default router;
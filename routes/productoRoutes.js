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
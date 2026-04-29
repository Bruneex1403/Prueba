/**
 * CAPA DE PRESENTACIÓN - Rutas de Platos
 * Registra las rutas de la API para el recurso /api/platos.
 *
 * @param {import('../controllers/PlatoController')} platoController
 * @returns {import('express').Router}
 */
const { Router } = require('express');

const createPlatoRouter = (platoController) => {
    const router = Router();

    // GET /api/platos → Obtener todos los platos del menú
    router.get('/', platoController.getAll);

    // POST /api/platos → Añadir un nuevo plato al menú
    router.post('/', platoController.create);

    return router;
};

module.exports = createPlatoRouter;

/**
 * CAPA DE PRESENTACIÓN - Rutas de Tragos
 * Registra las rutas de la API para el recurso /api/tragos.
 *
 * @param {import('../controllers/TragoController')} tragoController
 * @returns {import('express').Router}
 */
const { Router } = require('express');

const createTragoRouter = (tragoController) => {
    const router = Router();

    // GET /api/tragos → Obtener todos los tragos de la carta
    router.get('/', tragoController.getAll);

    return router;
};

module.exports = createTragoRouter;

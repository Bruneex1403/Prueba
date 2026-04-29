/**
 * CAPA DE PRESENTACIÓN - Rutas de Facturas
 * Registra las rutas de la API para el recurso /api/facturas.
 *
 * @param {import('../controllers/FacturaController')} facturaController
 * @returns {import('express').Router}
 */
const { Router } = require('express');

const createFacturaRouter = (facturaController) => {
    const router = Router();

    // GET /api/facturas → Obtener el historial de facturas
    router.get('/', facturaController.getAll);

    // POST /api/facturas → Crear y guardar una nueva factura
    router.post('/', facturaController.create);

    return router;
};

module.exports = createFacturaRouter;

/**
 * CAPA DE PRESENTACIÓN - FacturaController
 * Traduce las peticiones HTTP en llamadas a los Use Cases de Facturas.
 */
class FacturaController {
    /**
     * @param {import('../../application/facturas/GetFacturasUseCase')} getFacturasUseCase
     * @param {import('../../application/facturas/CreateFacturaUseCase')} createFacturaUseCase
     */
    constructor(getFacturasUseCase, createFacturaUseCase) {
        this.getFacturasUseCase = getFacturasUseCase;
        this.createFacturaUseCase = createFacturaUseCase;

        this.getAll = this.getAll.bind(this);
        this.create = this.create.bind(this);
    }

    /**
     * GET /api/facturas
     */
    async getAll(req, res) {
        try {
            const facturas = await this.getFacturasUseCase.execute();
            res.status(200).json(facturas);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener las facturas.', error: error.message });
        }
    }

    /**
     * POST /api/facturas
     */
    async create(req, res) {
        try {
            const nuevaFactura = await this.createFacturaUseCase.execute(req.body);
            res.status(201).json(nuevaFactura);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = FacturaController;

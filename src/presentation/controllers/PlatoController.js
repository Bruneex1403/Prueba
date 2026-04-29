/**
 * CAPA DE PRESENTACIÓN - PlatoController
 * Traduce las peticiones HTTP en llamadas a los Use Cases.
 * No contiene lógica de negocio: solo maneja req, res y delega al Use Case.
 */
class PlatoController {
    /**
     * @param {import('../../application/platos/GetPlatosUseCase')} getPlatosUseCase
     * @param {import('../../application/platos/AddPlatoUseCase')} addPlatoUseCase
     */
    constructor(getPlatosUseCase, addPlatoUseCase) {
        this.getPlatosUseCase = getPlatosUseCase;
        this.addPlatoUseCase = addPlatoUseCase;

        // Bind para conservar el contexto de 'this' al pasar como callback de Express
        this.getAll = this.getAll.bind(this);
        this.create = this.create.bind(this);
    }

    /**
     * GET /api/platos
     */
    async getAll(req, res) {
        try {
            const platos = await this.getPlatosUseCase.execute();
            res.status(200).json(platos);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener los platos.', error: error.message });
        }
    }

    /**
     * POST /api/platos
     */
    async create(req, res) {
        try {
            const nuevoPlato = await this.addPlatoUseCase.execute(req.body);
            res.status(201).json(nuevoPlato);
        } catch (error) {
            // Si la entidad lanzó un error de validación, retornamos 400
            res.status(400).json({ message: error.message });
        }
    }
}

module.exports = PlatoController;

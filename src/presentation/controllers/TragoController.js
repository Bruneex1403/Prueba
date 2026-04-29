/**
 * CAPA DE PRESENTACIÓN - TragoController
 * Traduce las peticiones HTTP en llamadas al Use Case de Tragos.
 */
class TragoController {
    /**
     * @param {import('../../application/tragos/GetTragosUseCase')} getTragosUseCase
     */
    constructor(getTragosUseCase) {
        this.getTragosUseCase = getTragosUseCase;
        this.getAll = this.getAll.bind(this);
    }

    /**
     * GET /api/tragos
     */
    async getAll(req, res) {
        try {
            const tragos = await this.getTragosUseCase.execute();
            res.status(200).json(tragos);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener los tragos.', error: error.message });
        }
    }
}

module.exports = TragoController;

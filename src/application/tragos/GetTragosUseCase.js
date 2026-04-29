/**
 * CAPA DE APLICACIÓN - Caso de Uso: Obtener Tragos
 * Orquesta la obtención de todos los tragos de la carta.
 */
class GetTragosUseCase {
    /**
     * @param {import('../../domain/repositories/ITragoRepository')} tragoRepository
     */
    constructor(tragoRepository) {
        this.tragoRepository = tragoRepository;
    }

    /**
     * Ejecuta el caso de uso.
     * @returns {Promise<import('../../domain/entities/Trago')[]>}
     */
    async execute() {
        return await this.tragoRepository.getAll();
    }
}

module.exports = GetTragosUseCase;

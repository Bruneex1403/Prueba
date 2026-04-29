/**
 * CAPA DE APLICACIÓN - Caso de Uso: Obtener Platos
 * Orquesta la obtención de todos los platos del menú.
 * Solo conoce la interfaz IPlatoRepository, no la implementación concreta.
 */
class GetPlatosUseCase {
    /**
     * @param {import('../../domain/repositories/IPlatoRepository')} platoRepository
     */
    constructor(platoRepository) {
        this.platoRepository = platoRepository;
    }

    /**
     * Ejecuta el caso de uso.
     * @returns {Promise<import('../../domain/entities/Plato')[]>}
     */
    async execute() {
        return await this.platoRepository.getAll();
    }
}

module.exports = GetPlatosUseCase;

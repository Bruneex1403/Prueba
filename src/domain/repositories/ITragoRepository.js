/**
 * CAPA DE DOMINIO - Interfaz ITragoRepository
 * Define el contrato que cualquier implementación de repositorio de Tragos debe cumplir.
 */
class ITragoRepository {
    /**
     * Retorna todos los tragos disponibles.
     * @returns {Promise<Trago[]>}
     */
    async getAll() {
        throw new Error('ITragoRepository.getAll() no está implementado.');
    }
}

module.exports = ITragoRepository;

/**
 * CAPA DE DOMINIO - Interfaz IPlatoRepository
 * Define el contrato que cualquier implementación de repositorio de Platos debe cumplir.
 * La capa de Aplicación solo conoce esta interfaz, nunca la implementación concreta.
 */
class IPlatoRepository {
    /**
     * Retorna todos los platos disponibles.
     * @returns {Promise<Plato[]>}
     */
    async getAll() {
        throw new Error('IPlatoRepository.getAll() no está implementado.');
    }

    /**
     * Guarda un nuevo plato y retorna el plato guardado.
     * @param {Plato} plato
     * @returns {Promise<Plato>}
     */
    async save(plato) {
        throw new Error('IPlatoRepository.save() no está implementado.');
    }
}

module.exports = IPlatoRepository;

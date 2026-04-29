/**
 * CAPA DE DOMINIO - Interfaz IFacturaRepository
 * Define el contrato que cualquier implementación de repositorio de Facturas debe cumplir.
 */
class IFacturaRepository {
    /**
     * Retorna todas las facturas guardadas.
     * @returns {Promise<Factura[]>}
     */
    async getAll() {
        throw new Error('IFacturaRepository.getAll() no está implementado.');
    }

    /**
     * Guarda una nueva factura y la retorna.
     * @param {Factura} factura
     * @returns {Promise<Factura>}
     */
    async save(factura) {
        throw new Error('IFacturaRepository.save() no está implementado.');
    }
}

module.exports = IFacturaRepository;

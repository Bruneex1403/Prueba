/**
 * CAPA DE APLICACIÓN - Caso de Uso: Obtener Facturas
 * Orquesta la obtención del historial completo de facturas.
 */
class GetFacturasUseCase {
    /**
     * @param {import('../../domain/repositories/IFacturaRepository')} facturaRepository
     */
    constructor(facturaRepository) {
        this.facturaRepository = facturaRepository;
    }

    /**
     * Ejecuta el caso de uso.
     * @returns {Promise<import('../../domain/entities/Factura')[]>}
     */
    async execute() {
        return await this.facturaRepository.getAll();
    }
}

module.exports = GetFacturasUseCase;

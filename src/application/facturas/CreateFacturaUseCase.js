/**
 * CAPA DE APLICACIÓN - Caso de Uso: Crear Factura
 * Contiene la lógica de negocio para generar y guardar una nueva factura.
 * El cálculo de subtotal, IGV y total ocurre en la entidad Factura (dominio).
 */
const Factura = require('../../domain/entities/Factura');

class CreateFacturaUseCase {
    /**
     * @param {import('../../domain/repositories/IFacturaRepository')} facturaRepository
     */
    constructor(facturaRepository) {
        this.facturaRepository = facturaRepository;
    }

    /**
     * Ejecuta el caso de uso.
     * @param {{ items: Array<{nombre: string, precio: number}> }} data
     * @returns {Promise<import('../../domain/entities/Factura')>} La factura guardada
     */
    async execute({ items }) {
        // La entidad Factura calcula automáticamente subtotal, IGV y total
        const nuevaFactura = new Factura(items);
        return await this.facturaRepository.save(nuevaFactura);
    }
}

module.exports = CreateFacturaUseCase;

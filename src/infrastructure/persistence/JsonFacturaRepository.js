/**
 * CAPA DE INFRAESTRUCTURA - JsonFacturaRepository
 * Implementación concreta de IFacturaRepository que persiste datos en un archivo JSON.
 */
const fs = require('fs/promises');
const path = require('path');
const IFacturaRepository = require('../../domain/repositories/IFacturaRepository');
const Factura = require('../../domain/entities/Factura');

const DB_PATH = path.join(__dirname, '../../../data/facturas.json');

class JsonFacturaRepository extends IFacturaRepository {
    /**
     * Lee el archivo JSON y retorna todas las facturas.
     * @returns {Promise<Factura[]>}
     */
    async getAll() {
        const data = await fs.readFile(DB_PATH, 'utf8');
        const facturasRaw = JSON.parse(data);
        // Reconstituimos las facturas con los datos guardados (incluyendo su fecha original)
        return facturasRaw.map(f => new Factura(f.items, f.fecha));
    }

    /**
     * Añade una nueva factura al archivo JSON y la retorna.
     * @param {Factura} factura
     * @returns {Promise<Factura>}
     */
    async save(factura) {
        const facturasActuales = await this.getAll();
        facturasActuales.push(factura);
        await fs.writeFile(DB_PATH, JSON.stringify(facturasActuales, null, 4), 'utf8');
        return factura;
    }
}

module.exports = JsonFacturaRepository;

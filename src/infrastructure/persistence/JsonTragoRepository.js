/**
 * CAPA DE INFRAESTRUCTURA - JsonTragoRepository
 * Implementación concreta de ITragoRepository que persiste datos en un archivo JSON.
 */
const fs = require('fs/promises');
const path = require('path');
const ITragoRepository = require('../../domain/repositories/ITragoRepository');
const Trago = require('../../domain/entities/Trago');

const DB_PATH = path.join(__dirname, '../../../data/tragos.json');

class JsonTragoRepository extends ITragoRepository {
    /**
     * Lee el archivo JSON y retorna todos los tragos como entidades Trago.
     * @returns {Promise<Trago[]>}
     */
    async getAll() {
        const data = await fs.readFile(DB_PATH, 'utf8');
        const tragosRaw = JSON.parse(data);
        return tragosRaw.map(t => new Trago(t.nombre, t.precio));
    }
}

module.exports = JsonTragoRepository;

/**
 * CAPA DE INFRAESTRUCTURA - JsonPlatoRepository
 * Implementación concreta de IPlatoRepository que persiste datos en un archivo JSON.
 * Es la única clase del sistema que sabe dónde y cómo se almacenan los platos.
 */
const fs = require('fs/promises');
const path = require('path');
const IPlatoRepository = require('../../domain/repositories/IPlatoRepository');
const Plato = require('../../domain/entities/Plato');

const DB_PATH = path.join(__dirname, '../../../data/platos.json');

class JsonPlatoRepository extends IPlatoRepository {
    /**
     * Lee el archivo JSON y retorna todos los platos como entidades Plato.
     * @returns {Promise<Plato[]>}
     */
    async getAll() {
        const data = await fs.readFile(DB_PATH, 'utf8');
        const platosRaw = JSON.parse(data);
        return platosRaw.map(p => new Plato(p.nombre, p.precio));
    }

    /**
     * Añade un nuevo plato al archivo JSON y lo retorna.
     * @param {Plato} plato
     * @returns {Promise<Plato>}
     */
    async save(plato) {
        const platosActuales = await this.getAll();
        platosActuales.push(plato);
        await fs.writeFile(DB_PATH, JSON.stringify(platosActuales, null, 4), 'utf8');
        return plato;
    }
}

module.exports = JsonPlatoRepository;

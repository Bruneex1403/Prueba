/**
 * CAPA DE APLICACIÓN - Caso de Uso: Añadir Plato
 * Contiene la lógica de negocio para añadir un nuevo plato al menú.
 * Valida los datos creando la entidad Plato antes de persistirla.
 */
const Plato = require('../../domain/entities/Plato');

class AddPlatoUseCase {
    /**
     * @param {import('../../domain/repositories/IPlatoRepository')} platoRepository
     */
    constructor(platoRepository) {
        this.platoRepository = platoRepository;
    }

    /**
     * Ejecuta el caso de uso.
     * @param {{ nombre: string, precio: number }} data - Datos del nuevo plato
     * @returns {Promise<import('../../domain/entities/Plato')>} El plato guardado
     */
    async execute({ nombre, precio }) {
        // La validación ocurre al instanciar la entidad (dominio)
        const nuevoPLato = new Plato(nombre, Number(precio));
        return await this.platoRepository.save(nuevoPLato);
    }
}

module.exports = AddPlatoUseCase;

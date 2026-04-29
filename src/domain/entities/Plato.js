/**
 * CAPA DE DOMINIO - Entidad Plato
 * Representa un plato del menú. No tiene dependencias externas.
 */
class Plato {
    /**
     * @param {string} nombre - Nombre del plato
     * @param {number} precio - Precio en soles
     */
    constructor(nombre, precio) {
        if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
            throw new Error('El nombre del plato es obligatorio.');
        }
        if (typeof precio !== 'number' || isNaN(precio) || precio < 0) {
            throw new Error('El precio debe ser un número positivo.');
        }

        this.nombre = nombre.trim();
        this.precio = precio;
    }
}

module.exports = Plato;

/**
 * CAPA DE DOMINIO - Entidad Trago
 * Representa un trago de la carta. No tiene dependencias externas.
 */
class Trago {
    /**
     * @param {string} nombre - Nombre del trago
     * @param {number} precio - Precio en soles
     */
    constructor(nombre, precio) {
        if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
            throw new Error('El nombre del trago es obligatorio.');
        }
        if (typeof precio !== 'number' || isNaN(precio) || precio < 0) {
            throw new Error('El precio debe ser un número positivo.');
        }

        this.nombre = nombre.trim();
        this.precio = precio;
    }
}

module.exports = Trago;

/**
 * CAPA DE DOMINIO - Entidad Factura
 * Representa una factura/cuenta cerrada. Contiene la lógica de cálculo de totales.
 */
class Factura {
    static IGV_RATE = 0.18;

    /**
     * @param {Array<{nombre: string, precio: number}>} items - Items consumidos
     * @param {string} [fecha] - Fecha ISO (opcional, se genera automáticamente)
     */
    constructor(items, fecha = new Date().toISOString()) {
        if (!Array.isArray(items) || items.length === 0) {
            throw new Error('La factura debe contener al menos un item.');
        }

        this.items = items;
        this.fecha = fecha;

        const subtotal = items.reduce((sum, item) => sum + item.precio, 0);
        this.subtotal = parseFloat(subtotal.toFixed(2));
        this.igv = parseFloat((subtotal * Factura.IGV_RATE).toFixed(2));
        this.total = parseFloat((subtotal + this.igv).toFixed(2));
    }
}

module.exports = Factura;

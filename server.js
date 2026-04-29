/**
 * PUNTO DE ENTRADA ÚNICO - server.js
 * ====================================
 * Aquí se ensambla toda la aplicación siguiendo Clean Architecture:
 *
 *  1. Se instancian los Repositorios (Infraestructura)
 *  2. Se inyectan en los Use Cases (Aplicación)
 *  3. Se inyectan en los Controllers (Presentación)
 *  4. Se registran las Rutas en Express
 *  5. Se sirven los archivos estáticos del Frontend
 *
 * Este patrón se llama "Composition Root": el único lugar donde
 * se crean y conectan todas las dependencias.
 */

const express = require('express');
const path = require('path');

// --- INFRAESTRUCTURA: Repositorios concretos ---
const JsonPlatoRepository   = require('./src/infrastructure/persistence/JsonPlatoRepository');
const JsonTragoRepository   = require('./src/infrastructure/persistence/JsonTragoRepository');
const JsonFacturaRepository = require('./src/infrastructure/persistence/JsonFacturaRepository');

// --- APLICACIÓN: Use Cases ---
const GetPlatosUseCase      = require('./src/application/platos/GetPlatosUseCase');
const AddPlatoUseCase       = require('./src/application/platos/AddPlatoUseCase');
const GetTragosUseCase      = require('./src/application/tragos/GetTragosUseCase');
const GetFacturasUseCase    = require('./src/application/facturas/GetFacturasUseCase');
const CreateFacturaUseCase  = require('./src/application/facturas/CreateFacturaUseCase');

// --- PRESENTACIÓN: Controllers ---
const PlatoController   = require('./src/presentation/controllers/PlatoController');
const TragoController   = require('./src/presentation/controllers/TragoController');
const FacturaController = require('./src/presentation/controllers/FacturaController');

// --- PRESENTACIÓN: Routers (fábricas) ---
const createPlatoRouter   = require('./src/presentation/routes/platoRoutes');
const createTragoRouter   = require('./src/presentation/routes/tragoRoutes');
const createFacturaRouter = require('./src/presentation/routes/facturaRoutes');

// ===========================================
// COMPOSITION ROOT - Ensamblaje de capas
// ===========================================

// 1. Instanciar repositorios
const platoRepository   = new JsonPlatoRepository();
const tragoRepository   = new JsonTragoRepository();
const facturaRepository = new JsonFacturaRepository();

// 2. Instanciar use cases inyectando repositorios
const getPlatosUseCase     = new GetPlatosUseCase(platoRepository);
const addPlatoUseCase      = new AddPlatoUseCase(platoRepository);
const getTragosUseCase     = new GetTragosUseCase(tragoRepository);
const getFacturasUseCase   = new GetFacturasUseCase(facturaRepository);
const createFacturaUseCase = new CreateFacturaUseCase(facturaRepository);

// 3. Instanciar controllers inyectando use cases
const platoController   = new PlatoController(getPlatosUseCase, addPlatoUseCase);
const tragoController   = new TragoController(getTragosUseCase);
const facturaController = new FacturaController(getFacturasUseCase, createFacturaUseCase);

// ===========================================
// CONFIGURACIÓN DE EXPRESS
// ===========================================

const app  = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en el cuerpo de las peticiones
app.use(express.json());

// Servir archivos estáticos del frontend desde la carpeta /public
app.use(express.static(path.join(__dirname, 'public')));

// --- RUTAS DE LA API ---
app.use('/api/platos',   createPlatoRouter(platoController));
app.use('/api/tragos',   createTragoRouter(tragoController));
app.use('/api/facturas', createFacturaRouter(facturaController));

// Ruta de salud — útil para verificar que el servidor está en línea
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Servidor de Carta de Restaurante activo.' });
});

// Manejador global de errores 404 para rutas de API no encontradas
app.use('/api/*', (req, res) => {
    res.status(404).json({ message: 'Ruta de API no encontrada.' });
});

// ===========================================
// INICIO DEL SERVIDOR
// ===========================================

app.listen(PORT, () => {
    console.log('=================================================');
    console.log('  🍽️  Carta de Restaurante - Clean Architecture  ');
    console.log('=================================================');
    console.log(`  Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`  API Platos:    http://localhost:${PORT}/api/platos`);
    console.log(`  API Tragos:    http://localhost:${PORT}/api/tragos`);
    console.log(`  API Facturas:  http://localhost:${PORT}/api/facturas`);
    console.log('=================================================');
});

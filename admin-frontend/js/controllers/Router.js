// js/controllers/Router.js
import { adminData } from '../models/mockData.js';
import { DashboardView } from '../views/DashboardView.js';
import { UsuariosView } from '../views/UsuariosView.js';
import { ProductosView } from '../views/ProductosView.js';
import { AuditoriaView } from '../views/AuditoriaView.js';

// Función para inicializar los eventos de la barra de navegación lateral
export const initNavigation = () => {
    // CORRECCIÓN: Seleccionamos '.nav-item' (como está en tu HTML)
    const navLinks = document.querySelectorAll('.nav-item');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que la página intente recargarse
            
            // CORRECCIÓN: Leemos 'data-target' (como está en tu HTML)
            const ruta = e.currentTarget.getAttribute('data-target');
            
            // Actualizar estilo visual para resaltar el botón activo
            navLinks.forEach(nav => nav.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            // Ejecutamos el router para cambiar la pantalla
            Router(ruta);
        });
    });
};

export const Router = (ruta) => {
    const appRoot = document.getElementById('app-root');
    const currentPathLabel = document.getElementById('current-path');

    appRoot.innerHTML = ''; 

    // --- INICIALIZACIÓN DE DATOS SIMULADOS (MOCK DATA FALLBACKS) ---
    // Esto previene errores si tu mockData.js aún no tiene estas estructuras
    if (!adminData.logs) {
        adminData.logs = [
            { id: 1, fecha: '05/06/2026, 14:03:00', usuario: 'Cajero Luis', accion: 'Eliminó el pago #405 del cliente Juan', riesgo: 'Alto', inusual: true },
            { id: 2, fecha: '05/06/2026, 06:15:00', usuario: 'Secretaria Ana', accion: 'Acceso al sistema fuera de horario', riesgo: 'Alto', inusual: true },
            { id: 3, fecha: '05/06/2026, 10:20:00', usuario: 'Administrador', accion: 'Aprobó desembolso #102', riesgo: 'Bajo', inusual: false }
        ];
    }
    if (!adminData.kpis) {
        adminData.kpis = {
            morosidad: { alDia: 75, atraso1a30: 15, atrasoMas30: 10 },
            flujo: { meses: ['Ene', 'Feb', 'Mar'], desembolsos: [10000, 15000, 12000], recaudacion: [11000, 14000, 16000] }
        };
    }
    if (!adminData.productosCrediticios) {
        adminData.productosCrediticios = [];
    }

    // Función auxiliar para inyectar trazabilidad (Auditoría) silenciosamente
    const registrarAuditoria = (accion, riesgo = 'Bajo', inusual = false) => {
        adminData.logs.unshift({
            id: adminData.logs.length + 1,
            fecha: new Date().toLocaleString(),
            usuario: 'Administrador (Tú)',
            accion: accion,
            riesgo: riesgo,
            inusual: inusual
        });
    };

    switch(ruta) {
        case 'dashboard':
            appRoot.innerHTML = DashboardView(adminData);
            currentPathLabel.textContent = 'Dashboard';
            
            // --- INICIA LÓGICA DEL CONTROLADOR DE DASHBOARD ---
            // Inicializamos los gráficos si Chart.js fue cargado y tenemos datos
            if (window.Chart && adminData.kpis) {
                // Gráfico Circular: Cartera en Riesgo
                const ctxMorosidad = document.getElementById('chart-morosidad');
                if (ctxMorosidad) {
                    new Chart(ctxMorosidad, {
                        type: 'pie',
                        data: {
                            labels: ['Al día', 'Atraso 1-30 días', 'Atraso +30 días'],
                            datasets: [{
                                data: [
                                    adminData.kpis.morosidad.alDia, 
                                    adminData.kpis.morosidad.atraso1a30, 
                                    adminData.kpis.morosidad.atrasoMas30
                                ],
                                backgroundColor: ['#4CAF50', '#FFC107', '#F44336']
                            }]
                        }
                    });
                }

                // Gráfico de Barras: Desembolsos vs Recaudación
                const ctxFlujo = document.getElementById('chart-flujo');
                if (ctxFlujo) {
                    new Chart(ctxFlujo, {
                        type: 'bar',
                        data: {
                            labels: adminData.kpis.flujo.meses,
                            datasets: [
                                { label: 'Desembolsos', data: adminData.kpis.flujo.desembolsos, backgroundColor: '#2196F3' },
                                { label: 'Recaudación', data: adminData.kpis.flujo.recaudacion, backgroundColor: '#4CAF50' }
                            ]
                        }
                    });
                }
            }
            // --- FIN LÓGICA ---
            break;
            
        case 'usuarios':
            appRoot.innerHTML = UsuariosView(adminData.usuarios);
            currentPathLabel.textContent = 'Gestión de Usuarios';
            
            // --- INICIA LÓGICA DEL CONTROLADOR DE USUARIOS ---
            const btnAbrir = document.getElementById('btn-abrir-modal');
            const btnCancelar = document.getElementById('btn-cancelar');
            const btnGuardar = document.getElementById('btn-guardar');
            const modal = document.getElementById('modal-usuario');

            // Abrir modal
            if (btnAbrir) {
                btnAbrir.addEventListener('click', () => {
                    modal.style.display = 'flex';
                });
            }

            // Cerrar modal
            if (btnCancelar) {
                btnCancelar.addEventListener('click', () => {
                    modal.style.display = 'none';
                });
            }

            // Guardar nuevo usuario
            if (btnGuardar) {
                btnGuardar.addEventListener('click', () => {
                    const nombre = document.getElementById('input-nombre').value;
                    const rol = document.getElementById('select-rol').value;
                    const inputLimite = document.getElementById('input-limite');
                    const limiteCaja = inputLimite && inputLimite.value ? parseFloat(inputLimite.value) : 0;

                    if(nombre.trim() === '') {
                        alert('Por favor ingresa un nombre');
                        return;
                    }

                    // 1. Actualizamos el "Modelo"
                    const nuevoId = adminData.usuarios.length + 1;
                    adminData.usuarios.push({
                        id: nuevoId,
                        nombre: nombre,
                        rol: rol,
                        limiteCaja: limiteCaja,
                        estado: 'Activo'
                    });

                    // Inyección de lógica: Registrar silenciosamente en auditoría
                    registrarAuditoria(`Creó un nuevo usuario: ${nombre} (${rol})`, 'Medio', false);

                    // 2. Redibujamos la vista
                    Router('usuarios'); 
                });
            }

            // Bloqueo rápido de usuario
            const botonesBloquear = document.querySelectorAll('.btn-bloquear');
            botonesBloquear.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const userId = parseInt(e.target.dataset.id);
                    const usuario = adminData.usuarios.find(u => u.id === userId);
                    
                    if (usuario && usuario.estado !== 'Bloqueado') {
                        const confirmar = confirm(`🚨 ALERTA DE SEGURIDAD 🚨\n¿Estás seguro de revocar INMEDIATAMENTE el acceso a ${usuario.nombre}?`);
                        if(confirmar) {
                            usuario.estado = 'Bloqueado';
                            registrarAuditoria(`Bloqueó por emergencia al usuario: ${usuario.nombre}`, 'Alto', true);
                            alert(`Acceso denegado: El usuario ${usuario.nombre} ha sido bloqueado exitosamente.`);
                            Router('usuarios'); 
                        }
                    }
                });
            });
            // --- FIN LÓGICA ---
            break;

        case 'productos':
        case 'tasas': // Agregado fallback por si tu botón dice 'tasas' en data-target
            // Asegúrate de tener ProductosView importado y creado, o cambiará a error
            if (typeof ProductosView === 'function') {
                appRoot.innerHTML = ProductosView(adminData.productosCrediticios);
                currentPathLabel.textContent = 'Productos y Tasas';

                // --- INICIA LÓGICA DEL CONTROLADOR DE PRODUCTOS ---
                const btnGuardarProducto = document.getElementById('btn-guardar-producto');
                const btnSimular = document.getElementById('btn-simular');

                if (btnGuardarProducto) {
                    btnGuardarProducto.addEventListener('click', () => {
                        const nombre = document.getElementById('prod-nombre').value;
                        const tasa = parseFloat(document.getElementById('prod-tasa').value);
                        const tipoMora = document.getElementById('prod-tipo-mora').value;
                        const valorMora = parseFloat(document.getElementById('prod-valor-mora').value);

                        if (!nombre || !tasa || !valorMora) {
                            alert('Todos los campos son obligatorios para crear el producto.');
                            return;
                        }

                        const nuevoId = (adminData.productosCrediticios.length > 0 ? Math.max(...adminData.productosCrediticios.map(p => p.id)) : 0) + 1;
                        adminData.productosCrediticios.push({
                            id: nuevoId,
                            nombre: nombre,
                            tasaInteresAnual: tasa,
                            tipoMora: tipoMora,
                            valorMora: valorMora
                        });

                        registrarAuditoria(`Creó el producto crediticio: "${nombre}" al ${tasa}%`, 'Medio', false);
                        alert(`Producto "${nombre}" creado exitosamente.`);
                        Router('productos'); 
                    });
                }

                if (btnSimular) {
                    btnSimular.addEventListener('click', () => {
                        const monto = parseFloat(document.getElementById('sim-monto').value);
                        const plazo = parseInt(document.getElementById('sim-plazo').value);
                        const productoId = parseInt(document.getElementById('sim-producto').value);
                        const resultadoDiv = document.getElementById('resultado-simulacion');

                        if (!monto || !plazo || !productoId) {
                            resultadoDiv.innerHTML = `<span style="color: red;">Ingrese monto, plazo y seleccione un producto.</span>`;
                            return;
                        }

                        const producto = adminData.productosCrediticios.find(p => p.id === productoId);
                        const tasaMensual = producto.tasaInteresAnual / 100 / 12;
                        const gananciaTotal = monto * tasaMensual * plazo;

                        resultadoDiv.innerHTML = `Ganancia Estimada (Intereses): <br><span style="color: #4CAF50; font-size: 1.5em;">S/ ${gananciaTotal.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>`;
                    });
                }
                // --- FIN LÓGICA ---
            } else {
                appRoot.innerHTML = `<div class="welcome-card"><h2>Tasas de Interés</h2><p>Módulo en construcción...</p></div>`;
                currentPathLabel.textContent = 'Tasas de Interés';
            }
            break;

        case 'auditoria':
            appRoot.innerHTML = AuditoriaView(adminData.logs);
            currentPathLabel.textContent = 'Auditoría y Trazabilidad';

            // --- INICIA LÓGICA DEL CONTROLADOR DE AUDITORÍA ---
            const btnFiltrar = document.getElementById('btn-filtrar-alertas');
            if (btnFiltrar) {
                let mostrandoSoloInusuales = false;
                btnFiltrar.addEventListener('click', () => {
                    mostrandoSoloInusuales = !mostrandoSoloInusuales;
                    const filas = document.querySelectorAll('#tabla-logs tr');
                    
                    filas.forEach(fila => {
                        const esInusual = fila.getAttribute('data-inusual') === 'true';
                        fila.style.display = (mostrandoSoloInusuales && !esInusual) ? 'none' : '';
                    });

                    btnFiltrar.textContent = mostrandoSoloInusuales ? 'Ver Todos los Registros' : '⚠️ Filtrar Operaciones Inusuales';
                });
            }
            // --- FIN LÓGICA ---
            break;

        default:
            appRoot.innerHTML = DashboardView(adminData);
            currentPathLabel.textContent = 'Dashboard';
    }
};
// js/views/DashboardView.js
export const DashboardView = (data) => {
    // Extraer logs inusuales si existen
    const alertasInusuales = data.logs ? data.logs.filter(log => log.inusual).slice(0, 3) : [];
    const alertasHTML = alertasInusuales.length > 0 
        ? alertasInusuales.map(alerta => `<li style="padding: 8px 0; border-bottom: 1px solid #ffd0d0;"><strong>⚠️ ${alerta.fecha}</strong> - ${alerta.usuario}: ${alerta.accion}</li>`).join('')
        : '<li style="color: var(--text-secondary);">No hay alertas recientes.</li>';

    return `
        <div class="welcome-card">
            <h2>Resumen General</h2>
            <div style="display: flex; gap: 20px; margin-top: 20px;">
                <div style="flex: 1; padding: 20px; background: var(--bg-base); border-radius: 8px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px;">Usuarios del Sistema</h3>
                    <p style="font-size: 24px; color: var(--accent-color); font-weight: bold;">${data.stats ? data.stats.usuariosTotales : '0'}</p>
                </div>
                <div style="flex: 1; padding: 20px; background: var(--bg-base); border-radius: 8px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px;">Créditos Activos</h3>
                    <p style="font-size: 24px; color: var(--accent-color); font-weight: bold;">${data.stats ? data.stats.creditosActivos : '0'}</p>
                </div>
                <div style="flex: 1; padding: 20px; background: var(--bg-base); border-radius: 8px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px;">Capital en Movimiento</h3>
                    <p style="font-size: 24px; color: var(--success-color); font-weight: bold;">S/ ${data.stats ? data.stats.capitalMovido : '0.00'}</p>
                </div>
            </div>

            <!-- Contenedores para los Gráficos de Chart.js -->
            <div style="display: flex; gap: 20px; margin-top: 30px;">
                <div style="flex: 1; background: var(--bg-base); padding: 20px; border-radius: 8px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px; margin-bottom: 15px; text-align: center;">Cartera en Riesgo (Morosidad)</h3>
                    <div style="position: relative; height: 250px; width: 100%; display: flex; justify-content: center;">
                        <canvas id="chart-morosidad"></canvas>
                    </div>
                </div>
                <div style="flex: 2; background: var(--bg-base); padding: 20px; border-radius: 8px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px; margin-bottom: 15px; text-align: center;">Flujo Mensual: Desembolsos vs Recaudación</h3>
                    <div style="position: relative; height: 250px; width: 100%;">
                        <canvas id="chart-flujo"></canvas>
                    </div>
                </div>
            </div>

            <div style="margin-top: 30px; padding: 20px; background: #2a1111; border-left: 4px solid var(--danger-color); border-radius: 8px; color: #ff8a8a;">
                <h3 style="font-size: 16px; margin-bottom: 10px;"><i class="fas fa-exclamation-triangle"></i> Alertas de Operaciones Inusuales</h3>
                <ul style="list-style: none; padding: 0; margin: 0; font-size: 14px;">
                    ${alertasHTML}
                </ul>
            </div>
        </div>
    `;
};
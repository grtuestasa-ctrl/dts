export const AuditoriaView = (logs) => {
    // Si no hay logs, mostrar mensaje
    if (!logs || logs.length === 0) return `<div class="welcome-card"><h2>No hay registros de auditoría aún.</h2></div>`;

    const filasHTML = logs.map(log => `
        <tr data-inusual="${log.inusual}" style="border-bottom: 1px solid var(--border-color); background: ${log.inusual ? '#fff0f0' : 'transparent'};">
            <td style="padding: 12px 5px; font-size: 13px;">${log.fecha}</td>
            <td style="padding: 12px 5px;"><strong>${log.usuario}</strong></td>
            <td style="padding: 12px 5px;">${log.accion}</td>
            <td style="padding: 12px 5px;">
                <span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; 
                    background: ${log.riesgo === 'Alto' ? 'var(--danger-color)' : (log.riesgo === 'Medio' ? 'var(--accent-color)' : 'var(--success-color)')}; color: white;">
                    ${log.riesgo}
                </span>
            </td>
        </tr>
    `).join('');

    return `
        <div class="welcome-card">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h2>Registro de Trazabilidad (Logs)</h2>
                <button id="btn-filtrar-alertas" style="padding: 8px 15px; background: var(--danger-color); color: white; border: none; border-radius: 4px; cursor: pointer;">
                    ⚠️ Filtrar Operaciones Inusuales
                </button>
            </div>
            <p style="color: var(--text-secondary); margin-bottom: 20px;">Historial inmutable de acciones en la plataforma.</p>
            
            <div style="overflow-x: auto;">
                <table style="width: 100%; text-align: left; border-collapse: collapse; min-width: 600px;">
                    <thead>
                        <tr style="border-bottom: 2px solid var(--border-color); color: var(--text-secondary);">
                            <th style="padding-bottom: 10px;">Fecha y Hora</th>
                            <th style="padding-bottom: 10px;">Usuario</th>
                            <th style="padding-bottom: 10px;">Acción Realizada</th>
                            <th style="padding-bottom: 10px;">Nivel de Riesgo</th>
                        </tr>
                    </thead>
                    <tbody id="tabla-logs">
                        ${filasHTML}
                    </tbody>
                </table>
            </div>
        </div>
    `;
};
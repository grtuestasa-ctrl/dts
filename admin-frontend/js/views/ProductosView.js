// js/views/ProductosView.js
export const ProductosView = (productosLista) => {
    let filasHTML = (productosLista && productosLista.length > 0) ? productosLista.map(p => `
        <tr style="border-bottom: 1px solid var(--border-color);">
            <td style="padding: 12px 0;">${p.id}</td>
            <td style="padding: 12px 0;">${p.nombre}</td>
            <td style="padding: 12px 0; color: var(--success-color); font-weight: bold;">${p.tasaInteresAnual}%</td>
            <td style="padding: 12px 0;">${p.tipoMora} (S/ ${p.valorMora})</td>
        </tr>
    `).join('') : '<tr><td colspan="4" style="padding: 12px 0; text-align:center; color: var(--text-secondary);">No hay productos registrados</td></tr>';

    return `
        <div class="welcome-card">
            <h2>Tasas de Interés y Productos</h2>
            <div style="display: flex; gap: 20px; margin-top: 20px; flex-wrap: wrap;">
                
                <!-- Formulario para crear producto -->
                <div style="flex: 1; min-width: 300px; background: var(--bg-base); padding: 20px; border-radius: 8px; border: 1px solid var(--border-color);">
                    <h3 style="margin-bottom: 15px;">Crear Nuevo Producto</h3>
                    <div class="form-group">
                        <label>Nombre del Producto</label>
                        <input type="text" id="prod-nombre" placeholder="Ej. Crédito Mototaxi">
                    </div>
                    <div class="form-group">
                        <label>Tasa de Interés Anual (%)</label>
                        <input type="number" id="prod-tasa" placeholder="Ej. 24">
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <div class="form-group" style="flex: 1;">
                            <label>Tipo de Mora</label>
                            <select id="prod-tipo-mora">
                                <option value="Diaria Fija">Diaria Fija</option>
                                <option value="Porcentaje Mensual">Porcentaje Mensual</option>
                            </select>
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label>Valor</label>
                            <input type="number" id="prod-valor-mora" placeholder="Ej. 5">
                        </div>
                    </div>
                    <button id="btn-guardar-producto" class="btn-primary" style="width: 100%; margin-top: 10px;">
                        <i class="fas fa-save"></i> Guardar Producto
                    </button>
                </div>

                <!-- Tabla de productos existentes -->
                <div style="flex: 2; min-width: 400px; background: var(--bg-base); padding: 20px; border-radius: 8px; border: 1px solid var(--border-color);">
                    <h3 style="margin-bottom: 15px;">Productos Activos</h3>
                    <table style="width: 100%; text-align: left; border-collapse: collapse;">
                        <thead>
                            <tr style="border-bottom: 2px solid var(--border-color); color: var(--text-secondary);">
                                <th style="padding-bottom: 10px;">ID</th>
                                <th style="padding-bottom: 10px;">Nombre</th>
                                <th style="padding-bottom: 10px;">Tasa Anual</th>
                                <th style="padding-bottom: 10px;">Configuración de Mora</th>
                            </tr>
                        </thead>
                        <tbody>${filasHTML}</tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
};
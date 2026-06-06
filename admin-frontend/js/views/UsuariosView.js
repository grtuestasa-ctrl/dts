// js/views/UsuariosView.js
export const UsuariosView = (usuariosLista) => {
    let filasHTML = usuariosLista.map(user => `
        <tr style="border-bottom: 1px solid var(--border-color);">
            <td style="padding: 12px 0;">${user.id}</td>
            <td style="padding: 12px 0;">${user.nombre}</td>
            <td style="padding: 12px 0;">${user.rol}</td>
            <td style="padding: 12px 0; color: ${user.estado === 'Activo' ? 'var(--success-color)' : 'var(--danger-color)'};">${user.estado}</td>
        </tr>
    `).join('');

    return `
        <div class="welcome-card">
            <h2>Gestión de Usuarios</h2>
            <button id="btn-abrir-modal" style="margin: 15px 0; padding: 10px 20px; background: var(--accent-color); color: white; border: none; border-radius: 6px; cursor: pointer;">+ Nuevo Usuario</button>
            
            <table style="width: 100%; text-align: left; border-collapse: collapse; margin-top: 10px;">
                <thead>
                    <tr style="border-bottom: 2px solid var(--border-color); color: var(--text-secondary);">
                        <th>ID</th><th>Nombre</th><th>Rol</th><th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    ${filasHTML}
                </tbody>
            </table>
        </div>

        <div id="modal-usuario" class="modal-overlay" style="display: none;">
            <div class="modal-content">
                <h3>Crear Nuevo Usuario</h3>
                <div class="form-group" style="margin-top: 15px;">
                    <label>Nombre Completo</label>
                    <input type="text" id="input-nombre" placeholder="Ej. Juan Pérez">
                </div>
                <div class="form-group">
                    <label>Rol en el Sistema</label>
                    <select id="select-rol">
                        <option value="Cajero">Cajero</option>
                        <option value="Secretaria">Secretaria</option>
                        <option value="Administrador">Administrador</option>
                    </select>
                </div>
                <div class="modal-actions">
                    <button id="btn-cancelar" class="btn-secondary">Cancelar</button>
                    <button id="btn-guardar" class="btn-primary">Guardar Usuario</button>
                </div>
            </div>
        </div>
    `;
};
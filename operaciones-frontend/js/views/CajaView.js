// js/views/CajaView.js
export const CajaView = () => {
    return `
        <div>
            <h2 style="margin-bottom: 20px;">Ventanilla de Cobros</h2>
            
            <!-- Buscador Rápido -->
            <div class="search-box">
                <input type="text" id="input-buscar-cliente" placeholder="Buscar cliente por DNI o Nombre..." autofocus>
                <button id="btn-buscar"><i class="fas fa-search"></i> Buscar</button>
            </div>

            <!-- Panel de Resultados (Simulado estáticamente por ahora) -->
            <div id="resultado-busqueda" class="card" style="display: flex; gap: 40px;">
                
                <!-- Datos del Cliente y Cuota -->
                <div style="flex: 1;">
                    <h3 style="color: var(--text-secondary); font-size: 14px; text-transform: uppercase;">Detalle de la Cuota</h3>
                    <h2 style="font-size: 28px; margin: 10px 0;">Luis García</h2>
                    <p style="color: var(--text-secondary);"><i class="fas fa-id-card"></i> DNI: 76543210</p>
                    
                    <div style="margin-top: 25px; padding: 15px; background: rgba(16, 185, 129, 0.1); border-left: 4px solid var(--accent-color); border-radius: 4px;">
                        <p style="font-size: 14px; color: var(--text-secondary);">Producto: Crédito Mototaxi (Préstamo #1042)</p>
                        <p style="font-size: 20px; margin-top: 5px;">Cuota a pagar: <strong>S/ 150.00</strong></p>
                        <p style="font-size: 14px; color: var(--danger-color); margin-top: 5px;">Mora por atraso (2 días): S/ 10.00</p>
                        <hr style="border-color: var(--border-color); margin: 10px 0;">
                        <p style="font-size: 24px; color: var(--accent-color); font-weight: bold;">Total: S/ 160.00</p>
                    </div>
                </div>

                <!-- Métodos de Pago -->
                <div style="flex: 1; border-left: 1px solid var(--border-color); padding-left: 40px;">
                    <h3 style="color: var(--text-secondary); font-size: 14px; text-transform: uppercase; margin-bottom: 15px;">Método de Pago</h3>
                    
                    <div class="pay-methods">
                        <button class="btn-pay selected">
                            <i class="fas fa-money-bill-wave" style="font-size: 24px; color: #4CAF50;"></i>
                            Efectivo
                        </button>
                        <button class="btn-pay">
                            <!-- En un entorno real, aquí pones la ruta a tus imágenes locales -->
                            <i class="fas fa-mobile-alt" style="font-size: 24px; color: #7b2cbf;"></i>
                            Yape
                        </button>
                        <button class="btn-pay">
                            <i class="fas fa-mobile-alt" style="font-size: 24px; color: #00e5ff;"></i>
                            Plin
                        </button>
                    </div>

                    <div style="margin-top: 30px;">
                        <label style="display: block; color: var(--text-secondary); margin-bottom: 5px;">Monto Recibido</label>
                        <input type="number" value="160.00" style="width: 100%; padding: 15px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-base); color: white; font-size: 20px; font-weight: bold;">
                    </div>

                    <button style="width: 100%; padding: 15px; margin-top: 20px; background: var(--accent-color); color: white; border: none; border-radius: 8px; font-size: 18px; font-weight: bold; cursor: pointer;">
                        Procesar Pago (S/ 160.00)
                    </button>
                </div>
            </div>
        </div>
    `;
};
// js/controllers/app.js
import { Router, initNavigation } from './Router.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar la vista de la Ventanilla (Caja) por defecto
    Router('caja');

    // 2. Activar la navegación superior
    initNavigation();
});
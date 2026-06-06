// js/controllers/app.js
import { Router, initNavigation } from './Router.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar la vista del Dashboard por defecto al abrir la página
    Router('dashboard');

    // 2. Activar los clics del menú lateral
    initNavigation();
});
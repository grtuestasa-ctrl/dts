// js/controllers/Router.js
import { CajaView } from '../views/CajaView.js';

export const initNavigation = () => {
    const navLinks = document.querySelectorAll('.nav-item');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); 
            const ruta = e.currentTarget.getAttribute('data-target');
            
            // Cambiar la clase 'active' para el resaltado visual
            navLinks.forEach(nav => nav.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            Router(ruta);
        });
    });
};

export const Router = (ruta) => {
    const appRoot = document.getElementById('app-root');
    appRoot.innerHTML = ''; 

    switch(ruta) {
        case 'caja':
            appRoot.innerHTML = CajaView();
            iniciarLogicaCaja(); // Activamos los clics de la ventanilla
            break;
            
        case 'clientes':
            appRoot.innerHTML = `<div class="card" style="text-align: center; padding: 50px;">
                                    <h2><i class="fas fa-users" style="color: var(--accent-color); font-size: 2em; margin-bottom: 15px;"></i></h2>
                                    <h2>Cartera de Clientes</h2>
                                    <p style="color: var(--text-secondary); margin-top: 10px;">Módulo en construcción...</p>
                                 </div>`;
            break;
            
        case 'cierre':
            appRoot.innerHTML = `<div class="card" style="text-align: center; padding: 50px;">
                                    <h2><i class="fas fa-lock" style="color: var(--danger-color); font-size: 2em; margin-bottom: 15px;"></i></h2>
                                    <h2>Arqueo y Cierre de Caja</h2>
                                    <p style="color: var(--text-secondary); margin-top: 10px;">Módulo en construcción...</p>
                                 </div>`;
            break;
            
        default:
            appRoot.innerHTML = CajaView();
            iniciarLogicaCaja();
    }
};

// --- Lógica Específica de la Vista de Caja ---
const iniciarLogicaCaja = () => {
    // 1. Lógica para seleccionar el método de pago
    const botonesPago = document.querySelectorAll('.btn-pay');
    
    botonesPago.forEach(boton => {
        boton.addEventListener('click', (e) => {
            // Quitamos la selección de todos los botones
            botonesPago.forEach(b => b.classList.remove('selected'));
            // Agregamos la selección solo al que hicimos clic
            e.currentTarget.classList.add('selected');
        });
    });

    // 2. Simulación del botón de cobro
    const btnProcesar = document.querySelector('button:last-of-type'); // El botón verde de procesar
    if (btnProcesar) {
        btnProcesar.addEventListener('click', () => {
            const metodoSeleccionado = document.querySelector('.btn-pay.selected').innerText.trim();
            alert(`✅ Pago de S/ 160.00 procesado exitosamente vía ${metodoSeleccionado}.`);
        });
    }
};
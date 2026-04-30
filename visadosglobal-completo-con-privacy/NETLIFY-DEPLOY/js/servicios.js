// ========================================
// DATOS DE SERVICIOS
// ========================================
const serviciosUSA = {
    completo: {
        nombre: "Paquete Completo",
        precio: 120,
        descripcion: "Todo incluido: DS-160 + Cita + Entrevista + Soporte",
        caracteristicas: [
            "Llenado completo DS-160",
            "Toma de cita en embajada",
            "Preparación para entrevista",
            "Revisión de documentos",
            "Soporte 24/7 por WhatsApp",
            "Seguimiento post-entrevista"
        ]
    },
    ds160: {
        nombre: "Solo Llenado DS-160",
        precio: 45,
        descripcion: "Llenado del formulario únicamente"
    },
    cita: {
        nombre: "Solo Toma de Cita",
        precio: 15,
        descripcion: "Agendamiento de cita (DS-160 ya listo)"
    },
    entrevista: {
        nombre: "Asesoría de Entrevista",
        precio: 35,
        descripcion: "Simulacro y preparación"
    },
    checklist: {
        nombre: "Checklist de Requisitos",
        precio: 20,
        descripcion: "Lista detallada de documentos"
    }
};

const serviciosSchengen = {
    completo: {
        nombre: "Paquete Completo Schengen",
        precio: 100,
        descripcion: "Todo incluido para tu visa europea",
        caracteristicas: [
            "Llenado formulario Schengen",
            "Checklist de requisitos",
            "Organización de documentos",
            "Carta de itinerario",
            "Ayuda con reservas",
            "Soporte por WhatsApp"
        ]
    },
    formulario: {
        nombre: "Solo Llenado Formulario",
        precio: 40,
        descripcion: "Llenado del formulario Schengen"
    },
    checklist: {
        nombre: "Checklist + Organización",
        precio: 30,
        descripcion: "Lista y organización de documentos"
    }
};

// ========================================
// ESTADO GLOBAL
// ========================================
let paisActual = 'usa';
let serviciosSeleccionados = [];
let totalActual = 0;

// ========================================
// SELECTOR DE PAÍS
// ========================================
function initCountrySelector() {
    const countryButtons = document.querySelectorAll('.country-btn');
    
    countryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover active de todos
            countryButtons.forEach(b => b.classList.remove('active'));
            // Agregar active al clickeado
            this.classList.add('active');
            
            // Cambiar país
            paisActual = this.dataset.country;
            
            // Mostrar servicios correspondientes
            mostrarServicios(paisActual);
            
            // Reset selección
            serviciosSeleccionados = [];
            totalActual = 0;
            actualizarCalculadora();
        });
    });
}

// ========================================
// MOSTRAR SERVICIOS
// ========================================
function mostrarServicios(pais) {
    const containersUSA = document.querySelectorAll('.services-usa');
    const containersSchengen = document.querySelectorAll('.services-schengen');
    
    if (pais === 'usa') {
        containersUSA.forEach(c => c.classList.add('active'));
        containersSchengen.forEach(c => c.classList.remove('active'));
    } else {
        containersUSA.forEach(c => c.classList.remove('active'));
        containersSchengen.forEach(c => c.classList.add('active'));
    }
}

// ========================================
// SELECCIÓN DE SERVICIOS
// ========================================
function initServiceSelection() {
    const servicioCards = document.querySelectorAll('.service-card');
    
    servicioCards.forEach(card => {
        // Buscar el botón dentro de la card
        const button = card.querySelector('button');
        
        if (button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const servicio = card.dataset.service;
                const precio = parseFloat(card.dataset.price);
                const tipo = card.dataset.tipo; // 'completo' o 'individual'
                
                if (tipo === 'completo') {
                    // Si selecciona paquete completo, deseleccionar individuales
                    serviciosSeleccionados = [{servicio, precio, tipo}];
                    document.querySelectorAll('.service-card').forEach(c => {
                        c.classList.remove('selected');
                    });
                    card.classList.add('selected');
                } else {
                    // Servicios individuales
                    // Deseleccionar paquete completo si está seleccionado
                    const paqueteCompleto = document.querySelector('.service-card[data-tipo="completo"].selected');
                    if (paqueteCompleto) {
                        paqueteCompleto.classList.remove('selected');
                        serviciosSeleccionados = [];
                    }
                    
                    // Toggle selección
                    const index = serviciosSeleccionados.findIndex(s => s.servicio === servicio);
                    if (index > -1) {
                        serviciosSeleccionados.splice(index, 1);
                        card.classList.remove('selected');
                    } else {
                        serviciosSeleccionados.push({servicio, precio, tipo});
                        card.classList.add('selected');
                    }
                }
                
                actualizarCalculadora();
            });
        }
    });
}

// ========================================
// ACTUALIZAR CALCULADORA
// ========================================
function actualizarCalculadora() {
    const calculadora = document.getElementById('priceCalculator');
    const totalElement = document.getElementById('totalPrice');
    const detailsElement = document.getElementById('priceDetails');
    const paymentButtons = document.getElementById('paymentButtons');
    
    if (serviciosSeleccionados.length === 0) {
        calculadora.style.display = 'none';
        if (paymentButtons) paymentButtons.style.display = 'none';
        return;
    }
    
    // Mostrar calculadora
    calculadora.style.display = 'block';
    
    // Calcular total
    totalActual = serviciosSeleccionados.reduce((sum, s) => sum + s.precio, 0);
    
    // Mostrar total con animación
    totalElement.textContent = `$${totalActual}`;
    totalElement.style.animation = 'pulse 0.5s';
    
    // Mostrar detalles
    const cantidadServicios = serviciosSeleccionados.length;
    const serviciosNombres = serviciosSeleccionados.map(s => s.servicio).join(', ');
    detailsElement.innerHTML = `<strong>${cantidadServicios} servicio${cantidadServicios > 1 ? 's' : ''} seleccionado${cantidadServicios > 1 ? 's' : ''}:</strong><br>${serviciosNombres}`;
    
    // Mostrar botones de pago con un pequeño delay para efecto visual
    setTimeout(() => {
        if (paymentButtons) {
            paymentButtons.style.display = 'flex';
            paymentButtons.style.animation = 'slideUp 0.5s';
        }
    }, 200);
    
    // Scroll suave hacia la calculadora
    setTimeout(() => {
        calculadora.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 300);
}

// ========================================
// BOTONES DE PAGO
// ========================================
function initPaymentButtons() {
    // PayPal
    const btnPayPal = document.getElementById('btnPayPal');
    if (btnPayPal) {
        btnPayPal.addEventListener('click', function(e) {
            e.preventDefault();
            if (serviciosSeleccionados.length === 0) {
                alert('Por favor selecciona al menos un servicio');
                return;
            }
            
            // Construir URL de PayPal
            const paypalUrl = `https://www.paypal.com/paypalme/robertotitus86/${totalActual}`;
            window.open(paypalUrl, '_blank');
        });
    }
    
    // WhatsApp
    const btnWhatsApp = document.getElementById('btnWhatsApp');
    if (btnWhatsApp) {
        btnWhatsApp.addEventListener('click', function(e) {
            e.preventDefault();
            if (serviciosSeleccionados.length === 0) {
                alert('Por favor selecciona al menos un servicio');
                return;
            }
            
            const serviciosNombres = serviciosSeleccionados.map(s => s.servicio).join('%0A• ');
            const mensaje = `Hola, quiero contratar los siguientes servicios:%0A%0A• ${serviciosNombres}%0A%0ATotal: $${totalActual} USD%0A%0APaís: ${paisActual === 'usa' ? 'Estados Unidos' : 'Europa Schengen'}`;
            
            const whatsappUrl = `https://wa.me/593994442512?text=${mensaje}`;
            window.open(whatsappUrl, '_blank');
        });
    }
    
    // Transferencia Bancaria
    const btnBank = document.getElementById('btnBank');
    if (btnBank) {
        btnBank.addEventListener('click', function(e) {
            e.preventDefault();
            if (serviciosSeleccionados.length === 0) {
                alert('Por favor selecciona al menos un servicio');
                return;
            }
            
            const serviciosNombres = serviciosSeleccionados.map(s => s.servicio).join('\n• ');
            const mensaje = `DATOS PARA TRANSFERENCIA BANCARIA\n\n` +
                          `Banco: Pichincha\n` +
                          `Tipo: Cuenta de Ahorros\n` +
                          `Número: 2200449871\n` +
                          `Titular: Roberto Paul Acosta Cabrera\n\n` +
                          `SERVICIOS SELECCIONADOS:\n• ${serviciosNombres}\n\n` +
                          `TOTAL A PAGAR: $${totalActual} USD\n\n` +
                          `Después de realizar la transferencia, envía el comprobante por WhatsApp al +593 99 444 2512`;
            
            // Mostrar modal o alert con los datos
            alert(mensaje);
            
            // También copiar al portapapeles si es posible
            if (navigator.clipboard) {
                navigator.clipboard.writeText(mensaje).then(() => {
                    console.log('Datos copiados al portapapeles');
                });
            }
        });
    }
}

// ========================================
// AGREGAR A FUNCIONES EXISTENTES
// ========================================

// Modificar la función de inicialización existente
const originalDOMContentLoaded = document.addEventListener;

document.addEventListener('DOMContentLoaded', function() {
    // Ejecutar funciones existentes
    if (typeof initNavigation === 'function') initNavigation();
    if (typeof initMobileMenu === 'function') initMobileMenu();
    if (typeof initStats === 'function') initStats();
    if (typeof initFAQ === 'function') initFAQ();
    if (typeof initContactForm === 'function') initContactForm();
    if (typeof initScrollTop === 'function') initScrollTop();
    if (typeof initSmoothScroll === 'function') initSmoothScroll();
    
    // Nuevas funciones
    initCountrySelector();
    initServiceSelection();
    initPaymentButtons();
    
    // Mostrar servicios USA por defecto
    mostrarServicios('usa');
});

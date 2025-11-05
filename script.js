// Manejo del formulario de contacto
const whatsappBtn = document.getElementById('whatsapp-btn');
const telegramBtn = document.getElementById('telegram-btn');
const serviceSelect = document.getElementById('service');
const serviceCards = document.querySelectorAll('.service-card');
const serialNumberGroup = document.getElementById('serial-number-group');
const serialNumberInput = document.getElementById('serial-number');
const ecidGroup = document.getElementById('ecid-group');
const ecidInput = document.getElementById('ecid');

// Implementar navegación con historial
let navigationHistory = [];
let currentHistoryIndex = -1;

function addToHistory(page, title) {
    // Remover elementos futuros si estamos en medio del historial
    navigationHistory = navigationHistory.slice(0, currentHistoryIndex + 1);

    navigationHistory.push({ page, title });
    currentHistoryIndex = navigationHistory.length - 1;

    updateNavigationButtons();
}

function goBack() {
    if (currentHistoryIndex > 0) {
        currentHistoryIndex--;
        const prevPage = navigationHistory[currentHistoryIndex];
        window.location.href = prevPage.page;
    }
}

function goForward() {
    if (currentHistoryIndex < navigationHistory.length - 1) {
        currentHistoryIndex++;
        const nextPage = navigationHistory[currentHistoryIndex];
        window.location.href = nextPage.page;
    }
}

function updateNavigationButtons() {
    // Esta función se puede expandir para mostrar/ocultar botones de navegación
    // Por ahora solo mantiene el estado
}

// Inicializar historial con la página actual
addToHistory(window.location.pathname, document.title);

// Lazy loading para animaciones SVG
function lazyLoadAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.style.animationPlayState = 'running';
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observar elementos con animaciones
    const animatedElements = document.querySelectorAll('.service-card, .hero h2, .hero p');
    animatedElements.forEach(element => {
        element.style.animationPlayState = 'paused';
        observer.observe(element);
    });
}

// Función para implementar búsqueda de servicios
function implementSearchFunctionality() {
    // Crear campo de búsqueda
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.innerHTML = `
        <div class="search-wrapper">
            <input type="text" id="service-search" placeholder="Buscar servicios..." aria-label="Buscar servicios">
            <button type="button" id="clear-search" aria-label="Limpiar búsqueda">×</button>
        </div>
    `;

    // Insertar antes de la sección de servicios
    const servicesSection = document.querySelector('.services');
    servicesSection.parentNode.insertBefore(searchContainer, servicesSection);

    const searchInput = document.getElementById('service-search');
    const clearButton = document.getElementById('clear-search');

    function filterServices(searchTerm) {
        const cards = document.querySelectorAll('.service-card');
        const term = searchTerm.toLowerCase().trim();

        cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const price = card.querySelector('.price').textContent.toLowerCase();

            const matches = title.includes(term) || description.includes(term) || price.includes(term);
            card.style.display = matches || term === '' ? 'block' : 'none';

            // Añadir animación de fade
            if (matches || term === '') {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 50);
            }
        });
    }

    searchInput.addEventListener('input', (e) => {
        filterServices(e.target.value);
    });

    clearButton.addEventListener('click', () => {
        searchInput.value = '';
        filterServices('');
        searchInput.focus();
    });

    // Búsqueda con Enter
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            filterServices(searchInput.value);
        }
        if (e.key === 'Escape') {
            searchInput.value = '';
            filterServices('');
        }
    });
}

// Función para manejar errores globales
function setupErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Error capturado:', e.error);
        // Podríamos enviar errores a un servicio de logging aquí
    });

    window.addEventListener('unhandledrejection', (e) => {
        console.error('Promesa rechazada:', e.reason);
    });
}

// Función para mejorar la navegación por teclado
function enhanceKeyboardNavigation() {
    // Permitir navegación con flechas en las tarjetas de servicio
    const serviceCards = document.querySelectorAll('.service-card[tabindex="0"]');
    let currentFocusIndex = -1;

    document.addEventListener('keydown', (e) => {
        if (e.target.closest('.service-card')) {
            const focusedCard = e.target.closest('.service-card');
            const cardIndex = Array.from(serviceCards).indexOf(focusedCard);

            switch (e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    const nextIndex = (cardIndex + 1) % serviceCards.length;
                    serviceCards[nextIndex].focus();
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    const prevIndex = cardIndex === 0 ? serviceCards.length - 1 : cardIndex - 1;
                    serviceCards[prevIndex].focus();
                    break;
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    focusedCard.click();
                    break;
            }
        }
    });
}

// Sistema de internacionalización (i18n)
const translations = {
    es: {
        'site-title': 'CycloneUnlock',
        'hero-title': 'Servicios de Desbloqueo Profesional',
        'hero-subtitle': 'Desbloquea tu dispositivo de manera segura y eficiente.',
        'services-heading': 'Nuestros Servicios',
        'service-bypass-icloud': 'Bypass iCloud',
        'service-bypass-icloud-desc': 'Elimina la activación de iCloud en tu dispositivo iOS.',
        'service-google-account': 'Quitar Cuenta Google',
        'service-google-account-desc': 'Remueve la cuenta de Google de tu dispositivo Android.',
        'service-mdm': 'Remover MDM',
        'service-mdm-desc': 'Elimina configuraciones de gestión de dispositivos móviles.',
        'service-iremovall-pro': 'Registro iRemoval Pro',
        'service-iremovall-pro-desc': 'Registro de número de serie para bypass iPhone con iRemoval Pro.',
        'service-frp-tools': 'Renta de Herramientas FRP',
        'service-frp-tools-desc': 'Renta de herramientas profesionales para bypass FRP en dispositivos Android.',
        'service-broque-ramdisk-pro': 'Broque Ramdisk Pro ECID Registration',
        'service-broque-ramdisk-pro-desc': 'Registro de ECID para bypass iPhone con Broque Ramdisk Pro.',
        'service-link-compatible': 'Ver modelos compatibles →',
        'contact-heading': 'Contáctanos',
        'payment-heading': 'Aceptamos Pagos',
        'contact-options': '¿Cómo prefieres contactarnos?',
        'search-placeholder': 'Buscar servicios...',
        'theme-toggle': 'Cambiar tema',
        'lang-toggle': 'Cambiar idioma'
    },
    en: {
        'site-title': 'CycloneUnlock',
        'hero-title': 'Professional Unlocking Services',
        'hero-subtitle': 'Unlock your device safely and efficiently.',
        'services-heading': 'Our Services',
        'service-bypass-icloud': 'Bypass iCloud',
        'service-bypass-icloud-desc': 'Remove iCloud activation from your iOS device.',
        'service-google-account': 'Remove Google Account',
        'service-google-account-desc': 'Remove Google account from your Android device.',
        'service-mdm': 'Remove MDM',
        'service-mdm-desc': 'Remove mobile device management configurations.',
        'service-iremovall-pro': 'iRemoval Pro Registration',
        'service-iremovall-pro-desc': 'Serial number registration for iPhone bypass with iRemoval Pro.',
        'service-frp-tools': 'FRP Tools Rental',
        'service-frp-tools-desc': 'Rent professional tools for FRP bypass on Android devices.',
        'service-broque-ramdisk-pro': 'Broque Ramdisk Pro ECID Registration',
        'service-broque-ramdisk-pro-desc': 'ECID registration for iPhone bypass with Broque Ramdisk Pro.',
        'service-link-compatible': 'View compatible models →',
        'contact-heading': 'Contact Us',
        'payment-heading': 'We Accept Payments',
        'contact-options': 'How would you like to contact us?',
        'search-placeholder': 'Search services...',
        'theme-toggle': 'Toggle theme',
        'lang-toggle': 'Change language'
    }
};

let currentLanguage = 'es';

// Función para cambiar idioma
function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;

    // Actualizar todos los elementos con data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Actualizar elementos con data-i18n-aria
    const ariaElements = document.querySelectorAll('[data-i18n-aria]');
    ariaElements.forEach(element => {
        const key = element.getAttribute('data-i18n-aria');
        if (translations[lang][key]) {
            element.setAttribute('aria-label', translations[lang][key]);
        }
    });

    // Actualizar placeholder del campo de búsqueda
    const searchInput = document.getElementById('service-search');
    if (searchInput) {
        searchInput.placeholder = translations[lang]['search-placeholder'] || 'Buscar servicios...';
    }

    // Actualizar selector de idioma
    const langBtn = document.getElementById('current-lang');
    if (langBtn) {
        langBtn.textContent = lang.toUpperCase();
    }

    // Guardar preferencia
    localStorage.setItem('preferred-language', lang);
}

// Función para inicializar el sistema de idiomas
function initializeLanguageSystem() {
    // Cargar idioma guardado
    const savedLang = localStorage.getItem('preferred-language') || 'es';
    changeLanguage(savedLang);

    // Event listener para el botón de cambio de idioma
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLanguage === 'es' ? 'en' : 'es';
            changeLanguage(newLang);
        });
    }
}

// Sistema de modo oscuro
let isDarkMode = false;

// Función para alternar modo oscuro
function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }

    // Actualizar icono del botón
    updateThemeIcon();

    // Guardar preferencia
    localStorage.setItem('dark-mode', isDarkMode.toString());
}

// Función para inicializar el sistema de modo oscuro
function initializeDarkMode() {
    // Cargar preferencia guardada
    const savedDarkMode = localStorage.getItem('dark-mode') === 'true';
    isDarkMode = savedDarkMode;
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
    }
    updateThemeIcon();

    // Event listener para el botón de cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }
}

// Función para actualizar el icono del tema
function updateThemeIcon() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        const svg = themeBtn.querySelector('svg');
        if (svg) {
            if (isDarkMode) {
                // Cambiar a icono de sol (modo claro)
                svg.innerHTML = '<path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>';
            } else {
                // Cambiar a icono de luna (modo oscuro)
                svg.innerHTML = '<path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>';
            }
        }
    }
}

// Función para registrar el Service Worker
async function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registrado:', registration);

            // Manejar actualizaciones
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                if (newWorker) {
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            // Nueva versión disponible
                            showUpdateNotification();
                        }
                    });
                }
            });
        } catch (error) {
            console.error('Error registrando Service Worker:', error);
        }
    }
}

// Función para mostrar notificación de actualización
function showUpdateNotification() {
    const notification = document.createElement('div');
    notification.className = 'update-notification';
    notification.innerHTML = `
        <div class="update-content">
            <p>¡Nueva versión disponible!</p>
            <button onclick="location.reload()">Actualizar</button>
        </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 10000);
}

// Función para mejorar analytics con eventos de conversión
function setupAnalytics() {
    // Track service selections
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const service = card.getAttribute('data-service');
            gtag('event', 'service_selected', {
                service_name: service,
                page_location: window.location.href
            });
        });
    });

    // Track contact button clicks
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.classList.contains('whatsapp-btn') ? 'whatsapp' : 'telegram';
            gtag('event', 'contact_attempt', {
                contact_platform: platform,
                page_location: window.location.href
            });
        });
    });

    // Track form submissions
    document.getElementById('whatsapp-btn')?.addEventListener('click', () => {
        gtag('event', 'form_submission', {
            form_type: 'contact',
            contact_method: 'whatsapp'
        });
    });

    document.getElementById('telegram-btn')?.addEventListener('click', () => {
        gtag('event', 'form_submission', {
            form_type: 'contact',
            contact_method: 'telegram'
        });
    });

    // Track theme and language changes
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        gtag('event', 'theme_toggle', {
            theme: isDarkMode ? 'light' : 'dark'
        });
    });

    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        gtag('event', 'language_toggle', {
            language: currentLanguage === 'es' ? 'en' : 'es'
        });
    });
}

// Función para mejorar error handling
function setupEnhancedErrorHandling() {
    // Error boundary para JavaScript errors
    window.addEventListener('error', (event) => {
        console.error('JavaScript Error:', event.error);

        // Send to analytics
        gtag('event', 'javascript_error', {
            error_message: event.error?.message || 'Unknown error',
            error_filename: event.filename,
            error_lineno: event.lineno,
            error_colno: event.colno
        });
    });

    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled Promise Rejection:', event.reason);

        gtag('event', 'promise_rejection', {
            error_message: event.reason?.message || 'Unknown promise rejection'
        });
    });

    // Network error handling
    window.addEventListener('online', () => {
        console.log('Connection restored');
        gtag('event', 'network_status', {
            status: 'online'
        });
    });

    window.addEventListener('offline', () => {
        console.log('Connection lost');
        gtag('event', 'network_status', {
            status: 'offline'
        });
    });
}

// Inicializar todas las mejoras cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    lazyLoadAnimations();
    implementSearchFunctionality();
    setupErrorHandling();
    enhanceKeyboardNavigation();
    initializeLanguageSystem();
    initializeDarkMode();
    initializeModelSelection();
    registerServiceWorker();
    setupAnalytics();
    setupEnhancedErrorHandling();

    // Sincronizar cambios de localStorage entre pestañas
    window.addEventListener('storage', (e) => {
        if (e.key === 'dark-mode') {
            const newDarkMode = e.newValue === 'true';
            if (newDarkMode !== isDarkMode) {
                isDarkMode = newDarkMode;
                if (newDarkMode) {
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
                updateThemeIcon();
            }
        } else if (e.key === 'preferred-language') {
            const newLang = e.newValue;
            if (newLang !== currentLanguage) {
                changeLanguage(newLang);
            }
        }
    });
});

// Elementos para la card de iRemoval Pro
const iremovallCard = document.getElementById('iremovall-card');
const serialInputContainer = document.getElementById('serial-input-container');
const cardSerialNumberInput = document.getElementById('card-serial-number');
const cardWhatsappBtn = document.getElementById('card-whatsapp-btn');
const cardTelegramBtn = document.getElementById('card-telegram-btn');

// Elementos para la card de Broque Ramdisk Pro
const broqueCard = document.getElementById('broque-ramdisk-pro');
const cardEcidInputContainer = document.getElementById('card-ecid-input-container');
const cardEcidInput = document.getElementById('card-ecid');
const cardEcidWhatsappBtn = document.getElementById('card-ecid-whatsapp-btn');
const cardEcidTelegramBtn = document.getElementById('card-ecid-telegram-btn');

// Elementos para la card de FRP Tools
const frpCard = document.querySelector('[data-service="frp-tools"]');
const toolSelectionContainer = document.getElementById('tool-selection-container');
const toolButtons = document.querySelectorAll('.tool-btn');
const toolWhatsappBtn = document.getElementById('tool-whatsapp-btn');
const toolTelegramBtn = document.getElementById('tool-telegram-btn');
let selectedTool = null;

// Función para generar mensaje según el servicio seleccionado
function generateServiceMessage(service, serialNumber = '', ecid = '') {
    const serviceNames = {
        'bypass-icloud': 'Bypass iCloud',
        'quitar-google': 'Quitar Cuenta Google',
        'mdm': 'Remover MDM',
        'iremovall-pro': 'Registro iRemoval Pro',
        'frp-tools': 'Renta de Herramientas FRP',
        'broque-ramdisk-pro': 'Broque Ramdisk Pro ECID Registration [A4-A11]'
    };

    const serviceName = serviceNames[service] || 'Servicio';
    let message = `Hola, estoy interesado en el servicio: ${serviceName}. ¿Podrías darme más información?`;

    if (service === 'iremovall-pro' && serialNumber.trim()) {
        message += ` Número de serie: ${serialNumber.trim()}`;
    }

    if (service === 'broque-ramdisk-pro' && ecid.trim()) {
        message += ` ECID: ${ecid.trim()}`;
    }

    return message;
}

// Función para abrir WhatsApp con indicador de carga
function openWhatsApp(service, serialNumber = '', ecid = '') {
    // Mostrar indicador de carga
    const button = event.target.closest('.contact-btn');
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="loading-spinner"></span> Abriendo...';
        button.disabled = true;

        setTimeout(() => {
            const message = encodeURIComponent(generateServiceMessage(service, serialNumber, ecid));
            const phoneNumber = '18092285566'; // Número de WhatsApp actualizado
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappUrl, '_blank');

            // Restaurar botón después de un breve delay
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 1000);
        }, 500);
    } else {
        // Fallback para llamadas directas
        const message = encodeURIComponent(generateServiceMessage(service, serialNumber, ecid));
        const phoneNumber = '18092285566'; // Número de WhatsApp actualizado
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Función para abrir Telegram con indicador de carga
function openTelegram(service, serialNumber = '', ecid = '') {
    // Mostrar indicador de carga
    const button = event.target.closest('.contact-btn');
    if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="loading-spinner"></span> Abriendo...';
        button.disabled = true;

        setTimeout(() => {
            const message = encodeURIComponent(generateServiceMessage(service, serialNumber, ecid));
            const username = 'tu_usuario_telegram'; // Reemplaza con tu username de Telegram
            const telegramUrl = `https://t.me/${username}?text=${message}`;
            window.open(telegramUrl, '_blank');

            // Restaurar botón después de un breve delay
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 1000);
        }, 500);
    } else {
        // Fallback para llamadas directas
        const message = encodeURIComponent(generateServiceMessage(service, serialNumber, ecid));
        const username = 'tu_usuario_telegram'; // Reemplaza con tu username de Telegram
        const telegramUrl = `https://t.me/${username}?text=${message}`;
        window.open(telegramUrl, '_blank');
    }
}

// Función para mostrar/ocultar el campo de número de serie y ECID con validación en tiempo real
function toggleSerialNumberField() {
    const selectedService = serviceSelect.value;
    if (selectedService === 'iremovall-pro') {
        serialNumberGroup.style.display = 'block';
        ecidGroup.style.display = 'none';
        ecidInput.value = '';
        // Limpiar validación previa
        serialNumberInput.classList.remove('valid', 'invalid');
    } else if (selectedService === 'broque-ramdisk-pro') {
        serialNumberGroup.style.display = 'none';
        serialNumberInput.value = '';
        ecidGroup.style.display = 'block';
        // Limpiar validación previa
        ecidInput.classList.remove('valid', 'invalid');
    } else {
        serialNumberGroup.style.display = 'none';
        serialNumberInput.value = '';
        ecidGroup.style.display = 'none';
        ecidInput.value = '';
        // Limpiar validación previa
        serialNumberInput.classList.remove('valid', 'invalid');
        ecidInput.classList.remove('valid', 'invalid');
    }
}

// Event listener para el cambio de servicio
serviceSelect.addEventListener('change', toggleSerialNumberField);

// Event listeners para los botones
whatsappBtn.addEventListener('click', () => {
    const selectedService = serviceSelect.value;
    if (selectedService) {
        const serialNumber = serialNumberInput.value;
        const ecid = ecidInput.value;
        openWhatsApp(selectedService, serialNumber, ecid);
    } else {
        alert('Por favor, selecciona un servicio primero.');
    }
});

// Función para hacer scroll suave a la sección de contacto
function scrollToContact() {
    const contactSection = document.querySelector('.contact');
    contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Función para seleccionar servicio y hacer scroll
function selectServiceAndScroll(serviceValue) {
    // Seleccionar el servicio en el dropdown
    serviceSelect.value = serviceValue;

    // Mostrar campos adicionales si es necesario
    toggleSerialNumberField();

    // Hacer scroll a la sección de contacto
    setTimeout(() => {
        scrollToContact();
    }, 300);

    // Resaltar temporalmente los botones de contacto
    setTimeout(() => {
        whatsappBtn.style.animation = 'pulse 0.6s ease-in-out';
        telegramBtn.style.animation = 'pulse 0.6s ease-in-out';

        setTimeout(() => {
            whatsappBtn.style.animation = '';
            telegramBtn.style.animation = '';
        }, 600);
    }, 800);
}

// Event listeners para las tarjetas de servicio
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const serviceValue = card.getAttribute('data-service');
        if (serviceValue) {
            if (serviceValue === 'iremovall-pro') {
                // Para iRemoval Pro, mostrar/ocultar el input en lugar de hacer scroll
                toggleSerialInput();
            } else if (serviceValue === 'broque-ramdisk-pro') {
                // Para Broque Ramdisk Pro, mostrar/ocultar el input ECID en lugar de hacer scroll
                toggleEcidInput();
            } else if (serviceValue === 'frp-tools') {
                // Para FRP Tools, mostrar/ocultar la selección de herramientas en lugar de hacer scroll
                toggleToolSelection();
            } else {
                selectServiceAndScroll(serviceValue);
            }
        }
    });
});

telegramBtn.addEventListener('click', () => {
    const selectedService = serviceSelect.value;
    if (selectedService) {
        const serialNumber = serialNumberInput.value;
        const ecid = ecidInput.value;
        openTelegram(selectedService, serialNumber, ecid);
    } else {
        alert('Por favor, selecciona un servicio primero.');
    }
});

// Función para mostrar/ocultar el input de número de serie para iRemoval Pro
function toggleSerialInput() {
    const isVisible = serialInputContainer.style.display !== 'none';
    if (isVisible) {
        serialInputContainer.style.display = 'none';
        cardSerialNumberInput.value = '';
        // Restaurar el tamaño normal de la card
        iremovallCard.style.height = 'auto';
    } else {
        serialInputContainer.style.display = 'block';
        // Ajustar el tamaño de la card para acomodar el contenido expandido
        setTimeout(() => {
            iremovallCard.style.height = iremovallCard.scrollHeight + 'px';
        }, 50);
        // Enfocar el input después de que se muestre
        setTimeout(() => {
            cardSerialNumberInput.focus();
        }, 100);
    }
}

// Función para mostrar/ocultar el input de ECID para Broque Ramdisk Pro
function toggleEcidInput() {
    const isVisible = cardEcidInputContainer.style.display !== 'none';
    if (isVisible) {
        cardEcidInputContainer.style.display = 'none';
        cardEcidInput.value = '';
        // Restaurar el tamaño normal de la card
        broqueCard.style.height = 'auto';
    } else {
        cardEcidInputContainer.style.display = 'block';
        // Ajustar el tamaño de la card para acomodar el contenido expandido
        setTimeout(() => {
            broqueCard.style.height = broqueCard.scrollHeight + 'px';
        }, 50);
        // Enfocar el input después de que se muestre
        setTimeout(() => {
            cardEcidInput.focus();
        }, 100);
    }
}

// Función para mostrar/ocultar la selección de herramientas para FRP Tools
function toggleToolSelection() {
    const isVisible = toolSelectionContainer.style.display !== 'none';
    if (isVisible) {
        toolSelectionContainer.style.display = 'none';
        // Limpiar selección
        selectedTool = null;
        toolButtons.forEach(btn => btn.classList.remove('selected'));
        // Restaurar el tamaño normal de la card
        frpCard.style.height = 'auto';
    } else {
        toolSelectionContainer.style.display = 'block';
        // Ajustar el tamaño de la card para acomodar el contenido expandido
        setTimeout(() => {
            frpCard.style.height = frpCard.scrollHeight + 'px';
        }, 50);
    }
}

// Función para validar el número de serie
function validateSerialNumber(serial) {
    // Solo letras y números, mínimo 10 caracteres
    const regex = /^[A-Za-z0-9]{10,20}$/;
    return regex.test(serial);
}

// Exportar funciones para testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateSerialNumber, validateEcid };
}

// Función para abrir WhatsApp desde la card
function openCardWhatsApp() {
    const serialNumber = cardSerialNumberInput.value.trim();
    if (!serialNumber) {
        alert('Por favor, ingresa el número de serie.');
        return;
    }

    if (!validateSerialNumber(serialNumber)) {
        alert('El número de serie debe contener solo letras y números, con un mínimo de 10 caracteres.');
        return;
    }

    const message = generateServiceMessage('iremovall-pro', serialNumber);
    const phoneNumber = '18092285566'; // Número de WhatsApp actualizado
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Función para abrir Telegram desde la card
function openCardTelegram() {
    const serialNumber = cardSerialNumberInput.value.trim();
    if (!serialNumber) {
        alert('Por favor, ingresa el número de serie.');
        return;
    }

    if (!validateSerialNumber(serialNumber)) {
        alert('El número de serie debe contener solo letras y números, con un mínimo de 10 caracteres.');
        return;
    }

    const message = generateServiceMessage('iremovall-pro', serialNumber);
    const username = 'tu_usuario_telegram'; // Reemplaza con tu username de Telegram
    const telegramUrl = `https://t.me/${username}?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
}

// Función para validar el ECID
function validateEcid(ecid) {
    // Solo caracteres hexadecimales, exactamente 16 caracteres
    const regex = /^[A-Fa-f0-9]{16}$/;
    return regex.test(ecid);
}

// Función para abrir WhatsApp desde la card de Broque Ramdisk Pro
function openCardEcidWhatsApp() {
    const ecid = cardEcidInput.value.trim();
    if (!ecid) {
        alert('Por favor, ingresa el ECID.');
        return;
    }

    if (!validateEcid(ecid)) {
        alert('El ECID debe contener exactamente 16 caracteres hexadecimales (0-9, A-F).');
        return;
    }

    const message = generateServiceMessage('broque-ramdisk-pro', '', ecid);
    const phoneNumber = '18092285566'; // Número de WhatsApp actualizado
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Función para abrir Telegram desde la card de Broque Ramdisk Pro
function openCardEcidTelegram() {
    const ecid = cardEcidInput.value.trim();
    if (!ecid) {
        alert('Por favor, ingresa el ECID.');
        return;
    }

    if (!validateEcid(ecid)) {
        alert('El ECID debe contener exactamente 16 caracteres hexadecimales (0-9, A-F).');
        return;
    }

    const message = generateServiceMessage('broque-ramdisk-pro', '', ecid);
    const username = 'tu_usuario_telegram'; // Reemplaza con tu username de Telegram
    const telegramUrl = `https://t.me/${username}?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
}

// Función para abrir WhatsApp desde la card de FRP Tools
function openToolWhatsApp() {
    if (!selectedTool) {
        alert('Por favor, selecciona una herramienta.');
        return;
    }

    const toolNames = {
        'unlock-tool': 'Unlock Tool Rent For [6 hours]',
        'tsm-tool': 'TSM Tool Rent [12 hours]'
    };

    const message = `Hola, estoy interesado en el servicio: Renta de Herramientas FRP. Herramienta seleccionada: ${toolNames[selectedTool]}. ¿Podrías darme más información?`;
    const phoneNumber = '18092285566'; // Número de WhatsApp actualizado
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Función para abrir Telegram desde la card de FRP Tools
function openToolTelegram() {
    if (!selectedTool) {
        alert('Por favor, selecciona una herramienta.');
        return;
    }

    const toolNames = {
        'unlock-tool': 'Unlock Tool Rent For [6 hours]',
        'tsm-tool': 'TSM Tool Rent [12 hours]'
    };

    const message = `Hola, estoy interesado en el servicio: Renta de Herramientas FRP. Herramienta seleccionada: ${toolNames[selectedTool]}. ¿Podrías darme más información?`;
    const username = 'tu_usuario_telegram'; // Reemplaza con tu username de Telegram
    const telegramUrl = `https://t.me/${username}?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
}

// Event listeners para los botones de la card
cardWhatsappBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openCardWhatsApp();
});
cardTelegramBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openCardTelegram();
});

// Event listeners para los botones de la card de Broque Ramdisk Pro
cardEcidWhatsappBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openCardEcidWhatsApp();
});
cardEcidTelegramBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openCardEcidTelegram();
});

// Event listeners para los botones de la card de FRP Tools
toolWhatsappBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openToolWhatsApp();
});
toolTelegramBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el evento se propague a la card
    openToolTelegram();
});

// Prevenir que los clics en el input y su contenedor activen el toggle de la card
cardSerialNumberInput.addEventListener('click', (e) => {
    e.stopPropagation();
});
serialInputContainer.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Prevenir que los clics en el input ECID y su contenedor activen el toggle de la card
cardEcidInput.addEventListener('click', (e) => {
    e.stopPropagation();
});
cardEcidInputContainer.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Prevenir que los clics en la selección de herramientas activen el toggle de la card
toolSelectionContainer.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Event listeners para los botones de selección de herramientas
toolButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        // Remover selección anterior
        toolButtons.forEach(btn => btn.classList.remove('selected'));
        // Seleccionar el botón actual
        button.classList.add('selected');
        selectedTool = button.getAttribute('data-tool');
    });
});

// Validación en tiempo real del input con feedback visual
cardSerialNumberInput.addEventListener('input', (e) => {
    const value = e.target.value;
    // Remover caracteres no válidos
    e.target.value = value.replace(/[^A-Za-z0-9]/g, '');

    // Validación visual
    if (value.length >= 10) {
        e.target.classList.add('valid');
        e.target.classList.remove('invalid');
    } else if (value.length > 0) {
        e.target.classList.add('invalid');
        e.target.classList.remove('valid');
    } else {
        e.target.classList.remove('valid', 'invalid');
    }
});

// Validación en tiempo real del input ECID con feedback visual
cardEcidInput.addEventListener('input', (e) => {
    const value = e.target.value;
    // Remover caracteres no válidos (solo hexadecimal)
    e.target.value = value.replace(/[^A-Fa-f0-9]/g, '');

    // Validación visual
    if (value.length === 16) {
        e.target.classList.add('valid');
        e.target.classList.remove('invalid');
    } else if (value.length > 0) {
        e.target.classList.add('invalid');
        e.target.classList.remove('valid');
    } else {
        e.target.classList.remove('valid', 'invalid');
    }
});

// Función para manejar la selección de modelos de iPhone
function initializeModelSelection() {
    const modelItems = document.querySelectorAll('.model-item');

    modelItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Prevenir que el evento se propague si se hace click en los botones de bypass
            if (e.target.classList.contains('bypass-btn')) {
                return;
            }

            // Remover clase 'selected' de todos los items
            document.querySelectorAll('.model-item').forEach(otherItem => {
                otherItem.classList.remove('selected');
            });

            // Ocultar todas las opciones de bypass
            document.querySelectorAll('.bypass-options').forEach(options => {
                options.style.display = 'none';
            });

            // Agregar clase 'selected' al item clickeado y mostrar sus opciones
            item.classList.add('selected');
            const bypassOptions = item.querySelector('.bypass-options');
            bypassOptions.style.display = 'flex';
        });
    });

    // Manejar clicks en los botones de bypass
    const bypassButtons = document.querySelectorAll('.bypass-btn');
    bypassButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();

            const bypassType = button.getAttribute('data-bypass');
            const modelItem = button.closest('.model-item');
            const modelName = modelItem.querySelector('strong').textContent;
            const buttonText = button.textContent;

            // Generar mensaje personalizado
            const message = `Hola, estoy interesado en el Bypass iCloud para ${modelName}. Quiero el ${buttonText}. ¿Podrías darme más información?`;

            // Abrir WhatsApp con el mensaje
            const phoneNumber = '18092285566';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// Validación para inputs del formulario principal
serialNumberInput.addEventListener('input', (e) => {
    const value = e.target.value;
    e.target.value = value.replace(/[^A-Za-z0-9]/g, '');

    if (value.length >= 10) {
        e.target.classList.add('valid');
        e.target.classList.remove('invalid');
    } else if (value.length > 0) {
        e.target.classList.add('invalid');
        e.target.classList.remove('valid');
    } else {
        e.target.classList.remove('valid', 'invalid');
    }
});

ecidInput.addEventListener('input', (e) => {
    const value = e.target.value;
    e.target.value = value.replace(/[^A-Fa-f0-9]/g, '');

    if (value.length === 16) {
        e.target.classList.add('valid');
        e.target.classList.remove('invalid');
    } else if (value.length > 0) {
        e.target.classList.add('invalid');
        e.target.classList.remove('valid');
    } else {
        e.target.classList.remove('valid', 'invalid');
    }
});


// Manejo de la selección de modelos de iPhone
document.addEventListener('DOMContentLoaded', () => {
    const modelItems = document.querySelectorAll('.model-item');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const telegramBtn = document.getElementById('telegram-btn');

    let selectedModel = '';
    let selectedBypassType = '';

    // Función para generar mensaje con modelo y tipo de bypass seleccionado
    function generateModelMessage(model, bypassType) {
        const bypassNames = {
            'wifi': 'Bypass WiFi Only',
            'full': 'Bypass Full Señal'
        };
        const bypassName = bypassNames[bypassType] || 'Bypass';
        return `Hola, estoy interesado en el ${bypassName} para mi ${model}. ¿Podrías darme más información sobre el proceso y precio?`;
    }

    // Función para abrir WhatsApp
    function openWhatsApp(model, bypassType) {
        const message = encodeURIComponent(generateModelMessage(model, bypassType));
        const phoneNumber = '18092285566';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    }

    // Función para abrir Telegram
    function openTelegram(model, bypassType) {
        const message = encodeURIComponent(generateModelMessage(model, bypassType));
        const username = 'tu_usuario_telegram';
        const telegramUrl = `https://t.me/${username}?text=${message}`;
        window.open(telegramUrl, '_blank');
    }

    // Event listeners para items de modelo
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

            // Obtener el nombre del modelo
            selectedModel = item.querySelector('strong').textContent;
        });
    });

    // Event listeners para botones de bypass
    const bypassButtons = document.querySelectorAll('.bypass-btn');
    bypassButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();

            const bypassType = button.getAttribute('data-bypass');
            selectedBypassType = bypassType;

            // Generar mensaje personalizado
            const message = generateModelMessage(selectedModel, bypassType);

            // Abrir WhatsApp con el mensaje
            const phoneNumber = '18092285566';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });

    // Event listeners para botones de contacto (si se usan desde el formulario)
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            if (selectedModel && selectedBypassType) {
                openWhatsApp(selectedModel, selectedBypassType);
            } else {
                alert('Por favor, selecciona un modelo de iPhone y tipo de bypass primero.');
            }
        });
    }

    if (telegramBtn) {
        telegramBtn.addEventListener('click', () => {
            if (selectedModel && selectedBypassType) {
                openTelegram(selectedModel, selectedBypassType);
            } else {
                alert('Por favor, selecciona un modelo de iPhone y tipo de bypass primero.');
            }
        });
    }
});